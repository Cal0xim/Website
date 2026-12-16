/* Skupne funkcije za vse strani (igra, zmaga, poraz). Naloži se za podatki.js. */

const KLJUC_STANJA = "uganiNaslovnico";
const MAX_POSKUSOV = 5;

// Moč zamegljenosti (v px) glede na število že porabljenih poskusov.
// 0 poskusov -> zelo zamegljeno, 4 napačni poskusi -> skoraj ostro.
const MEGLA_PX = [28, 20, 12, 6, 2];

/* ---------- Normalizacija odgovora ---------- */

function normaliziraj(besedilo) {
  return besedilo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")   // odstrani šumnike (č -> c, š -> s, ž -> z)
    .replace(/&/g, " and ")
    .trim()
    .replace(/^the\s+/, "")            // "The Witcher 3" == "Witcher 3"
    .replace(/[^a-z0-9]/g, "");        // odstrani presledke in ločila
}

function jeUstrezno(odgovor, igra) {
  const g = normaliziraj(odgovor);
  if (!g) return false;
  const sprejeti = [igra.ime, ...(igra.alias || [])].map(normaliziraj);
  return sprejeti.includes(g);
}

/* ---------- Stanje igre (ostane med stranmi) ---------- */
/*
 * stanje = {
 *   id:      indeks igre v seznamu IGRE,
 *   poskusi: ["prvi ugib", "drugi ugib", ...],
 *   status:  "igra" | "zmaga" | "poraz"
 * }
 */

function naloziStanje() {
  try {
    const s = JSON.parse(localStorage.getItem(KLJUC_STANJA));
    if (s && Number.isInteger(s.id) && IGRE[s.id] && Array.isArray(s.poskusi)) return s;
  } catch (e) { /* pokvarjen zapis ali localStorage ni na voljo */ }
  return null;
}

function shraniStanje(stanje) {
  try {
    localStorage.setItem(KLJUC_STANJA, JSON.stringify(stanje));
  } catch (e) { /* npr. zasebni način – igra še vedno dela znotraj strani */ }
}

function novoStanje(prejsnji) {
  // Naključna igra, ki ni enaka prejšnji (če je v seznamu več kot ena).
  let id;
  do {
    id = Math.floor(Math.random() * IGRE.length);
  } while (IGRE.length > 1 && prejsnji && id === prejsnji.id);
  const stanje = { id: id, poskusi: [], status: "igra" };
  shraniStanje(stanje);
  return stanje;
}

/* ---------- Naslovnica ---------- */

function urlSlik(igra) {
  if (igra.slika) return [igra.slika];
  const osnova = "https://cdn.cloudflare.steamstatic.com/steam/apps/" + igra.steam;
  return [osnova + "/library_600x900.jpg", osnova + "/header.jpg"];
}

/*
 * Prikaže naslovnico v elementu `okvir` z zamegljenostjo `megla` (px).
 * Če se slika ne naloži (poskusi vse URL-je), pokliče `ceNeUspe`.
 */
function prikaziNaslovnico(okvir, igra, megla, ceNeUspe) {
  const urlji = urlSlik(igra);
  let i = 0;

  const slika = document.createElement("img");
  slika.alt = "Zamegljena naslovnica videoigre";
  slika.draggable = false;
  slika.style.transition = "filter 0.4s ease";
  nastaviMeglo(slika, megla);

  slika.addEventListener("error", function () {
    i++;
    if (i < urlji.length) {
      slika.src = urlji[i];
    } else {
      okvir.textContent = "?";
      if (ceNeUspe) ceNeUspe();
    }
  });

  slika.src = urlji[0];
  okvir.textContent = "";
  okvir.appendChild(slika);
  return slika;
}

function nastaviMeglo(slika, px) {
  slika.style.filter = px > 0 ? "blur(" + px + "px)" : "none";
  // Rahla povečava skrije svetle robove, ki jih naredi blur.
  slika.style.transform = px > 0 ? "scale(1.2)" : "none";
}
