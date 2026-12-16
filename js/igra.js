/* Logika strani igra.html */

(function () {
  const elNaslovnica = document.getElementById("naslovnica");
  const elPoskus     = document.getElementById("poskus");
  const elOdgovor    = document.getElementById("odgovor");
  const elUgibaj     = document.getElementById("ugibaj");
  const elPredaj     = document.getElementById("predaj");
  const elSeznam     = document.getElementById("prejsnji-poskusi");

  let stanje = naloziStanje();
  let slika = null;
  let ponovnihNalaganj = 0;

  // Nova igra, če še ni nobene ali če je prejšnja že končana.
  if (!stanje || stanje.status !== "igra") {
    stanje = novoStanje(stanje);
  }

  function megla() {
    return MEGLA_PX[Math.min(stanje.poskusi.length, MEGLA_PX.length - 1)];
  }

  function prikaziSliko() {
    slika = prikaziNaslovnico(elNaslovnica, IGRE[stanje.id], megla(), function () {
      // Slika se ni naložila. Če igralec še ni ugibal, izberemo drugo igro.
      if (stanje.poskusi.length === 0 && ponovnihNalaganj < 5) {
        ponovnihNalaganj++;
        stanje = novoStanje(stanje);
        prikaziSliko();
      }
    });
  }

  function osvezi() {
    elPoskus.textContent = "Poskus " + (stanje.poskusi.length + 1) + " od " + MAX_POSKUSOV;

    elSeznam.textContent = "";
    stanje.poskusi.forEach(function (p) {
      const li = document.createElement("li");
      li.textContent = "✗ " + p;   // textContent: uporabnikov vnos nikoli ne postane HTML
      elSeznam.appendChild(li);
    });

    if (slika) nastaviMeglo(slika, megla());
  }

  function sporociloZaTrenutek(besedilo) {
    elPoskus.textContent = besedilo;
    setTimeout(osvezi, 1500);
  }

  function ugibaj() {
    const vnos = elOdgovor.value.trim();
    if (!vnos) {
      elOdgovor.focus();
      return;
    }

    // Ponovljenega ugiba ne štejemo kot nov poskus.
    const norm = normaliziraj(vnos);
    if (stanje.poskusi.some(function (p) { return normaliziraj(p) === norm; })) {
      sporociloZaTrenutek("Tega si že poskusil.");
      elOdgovor.select();
      return;
    }

    stanje.poskusi.push(vnos);

    if (jeUstrezno(vnos, IGRE[stanje.id])) {
      stanje.status = "zmaga";
      shraniStanje(stanje);
      location.href = "zmaga.html";
      return;
    }

    if (stanje.poskusi.length >= MAX_POSKUSOV) {
      stanje.status = "poraz";
      shraniStanje(stanje);
      location.href = "poraz.html";
      return;
    }

    shraniStanje(stanje);
    elOdgovor.value = "";
    elOdgovor.focus();
    osvezi();
  }

  function predajSe() {
    if (!confirm("Res se želiš predati?")) return;
    stanje.status = "poraz";
    shraniStanje(stanje);
    location.href = "poraz.html";
  }

  elUgibaj.addEventListener("click", ugibaj);
  elPredaj.addEventListener("click", predajSe);
  elOdgovor.addEventListener("keydown", function (e) {
    if (e.key === "Enter") ugibaj();
  });

  prikaziSliko();
  osvezi();
  elOdgovor.focus();
})();
