# Ocena uporabnosti z metodo KLM: Navigacija med stranmi

**Avtor:** Jaša Vodovnik (@Flamey0)
**Testni scenarij:** [scenarij-1-navigacija.md](../testni-scenariji/scenarij-1-navigacija.md)

Predpostavka: uporabnik ima ves čas roko na miški, zato operator H (premik roke med miško in tipkovnico) ni potreben.

## Ocena po korakih

| Korak | Opis | Operatorji | Čas |
|---|---|---|---|
| 1 | Klik na gumb **Igraj** na domači strani | M + P + B + B + R | 1,35 + 1,1 + 0,2 + 0,1 = 2,75 s |
| 2 | Klik na **Pravila** v navigaciji | M + P + B + B + R | 1,35 + 1,1 + 0,2 + 0,1 = 2,75 s |
| 3 | Klik na gumb **Začni igro** | M + P + B + B + R | 1,35 + 1,1 + 0,2 + 0,1 = 2,75 s |
| 4 | Klik na **Domov** v navigaciji | M + P + B + B + R | 1,35 + 1,1 + 0,2 + 0,1 = 2,75 s |

Legenda: M = miselna priprava (1,35 s), P = premik miške na cilj (1,1 s), B + B = pritisk in spust gumba miške (klik, 0,2 s), R = odziv sistema (izmerjeno: približno 0,1 s, ker je stran statična in se naloži skoraj takoj).

## Skupni predvideni čas

4 × 2,75 s = **11,0 s**

## Komentar

Največ časa vzame **miselna priprava (M)**, saj mora uporabnik na vsaki strani najprej poiskati, kje je naslednji gumb ali povezava (skupaj 5,4 s od 11 s). Drugi največji del so **premiki miške (P)**, ker so gumbi na sredini strani, povezave v navigaciji pa v zgornjem desnem kotu.

**Predlog izboljšave:** kratka pravila bi lahko prikazali kar na domači strani ali na strani z igro (npr. kot zložljiv razdelek »Kako igrati?«). Tako uporabnik ne bi potreboval dveh dodatnih klikov (Pravila in Začni igro), kar bi prihranilo približno 5,5 s.
