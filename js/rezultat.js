/* Logika strani zmaga.html in poraz.html */

(function () {
  const elStPoskusov = document.getElementById("st-poskusov");   // obstaja samo na zmaga.html
  const elSporocilo  = document.getElementById("sporocilo");     // obstaja samo na poraz.html
  const jeZmaga = !!elStPoskusov;

  const stanje = naloziStanje();

  // Če ni končane igre (ali je napačne vrste), pošljemo igralca na igro.
  if (!stanje || stanje.status !== (jeZmaga ? "zmaga" : "poraz")) {
    location.replace("igra.html");
    return;
  }

  const igra = IGRE[stanje.id];

  // Naslovnica brez zamegljenosti + ime igre.
  const slika = prikaziNaslovnico(document.getElementById("naslovnica"), igra, 0);
  slika.alt = "Naslovnica igre " + igra.ime;
  document.getElementById("ime-igre").textContent = igra.ime;

  if (jeZmaga) {
    const n = stanje.poskusi.length;
    elStPoskusov.textContent = n;
    // Besedilo za številko je v HTML-ju " poskusih." – pri 1 mora biti "poskusu".
    if (elStPoskusov.nextSibling) {
      elStPoskusov.nextSibling.textContent = n === 1 ? " poskusu." : " poskusih.";
    }
  } else {
    elSporocilo.textContent = stanje.poskusi.length >= MAX_POSKUSOV
      ? "Porabil si vseh " + MAX_POSKUSOV + " poskusov. Pravilen odgovor je bil:"
      : "Predal si se. Pravilen odgovor je bil:";
  }
})();
