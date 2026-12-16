/*
 * Seznam iger.
 *
 * ime     – pravilno ime, ki se prikaže na koncu igre
 * alias   – drugi sprejemljivi zapisi (kratice, brez številk ...)
 * steam   – Steam App ID; naslovnica se naloži s Steamovega CDN-ja
 * slika   – (neobvezno) lastna pot do slike, npr. "img/portal2.jpg".
 *           Če je podana, ima prednost pred Steamom.
 *
 * Novo igro dodaš tako, da dodaš še en vnos v seznam.
 * Pri ugibanju se ne upoštevajo velike/male črke, šumniki, presledki
 * in ločila, začetni "the" pa se prav tako ignorira.
 */
const IGRE = [
  { ime: "Portal 2",                  alias: ["portal2"],                         steam: 620 },
  { ime: "Half-Life 2",               alias: ["hl2", "half life 2"],              steam: 220 },
  { ime: "Left 4 Dead 2",             alias: ["l4d2"],                            steam: 550 },
  { ime: "Team Fortress 2",           alias: ["tf2"],                             steam: 440 },
  { ime: "Counter-Strike 2",          alias: ["cs2", "counter strike 2"],         steam: 730 },
  { ime: "Dota 2",                    alias: [],                                  steam: 570 },
  { ime: "Terraria",                  alias: [],                                  steam: 105600 },
  { ime: "Stardew Valley",            alias: [],                                  steam: 413150 },
  { ime: "Hollow Knight",             alias: [],                                  steam: 367520 },
  { ime: "The Witcher 3: Wild Hunt",  alias: ["witcher 3", "witcher3", "the witcher 3"], steam: 292030 },
  { ime: "Fallout 4",                 alias: [],                                  steam: 377160 },
  { ime: "Cyberpunk 2077",            alias: ["cyberpunk"],                       steam: 1091500 },
  { ime: "Elden Ring",                alias: [],                                  steam: 1245620 },
  { ime: "Dark Souls III",            alias: ["dark souls 3", "ds3"],             steam: 374320 },
  { ime: "Sekiro: Shadows Die Twice", alias: ["sekiro"],                          steam: 814380 },
  { ime: "Celeste",                   alias: [],                                  steam: 504230 },
  { ime: "Undertale",                 alias: [],                                  steam: 391540 },
  { ime: "Hades",                     alias: [],                                  steam: 1145360 },
  { ime: "Cuphead",                   alias: [],                                  steam: 268910 },
  { ime: "Rocket League",             alias: [],                                  steam: 252950 },
  { ime: "Grand Theft Auto V",        alias: ["gta 5", "gta v", "gta5", "gtav"],  steam: 271590 },
  { ime: "Red Dead Redemption 2",     alias: ["rdr2", "red dead 2"],              steam: 1174180 },
  { ime: "Subnautica",                alias: [],                                  steam: 264710 },
  { ime: "Among Us",                  alias: [],                                  steam: 945360 },
  { ime: "Baldur's Gate 3",           alias: ["bg3", "baldurs gate 3"],           steam: 1086940 },
  { ime: "DOOM Eternal",              alias: ["doom eternal"],                    steam: 782330 },
  { ime: "Disco Elysium",             alias: [],                                  steam: 632470 },
  { ime: "Outer Wilds",               alias: [],                                  steam: 753640 },
  { ime: "Slay the Spire",            alias: [],                                  steam: 646570 },
  { ime: "Valheim",                   alias: [],                                  steam: 892970 },
  { ime: "Lethal Company",            alias: [],                                  steam: 1966720 },
  { ime: "Hogwarts Legacy",           alias: [],                                  steam: 990080 },
  { ime: "Factorio",                  alias: [],                                  steam: 427520 },
  { ime: "Garry's Mod",               alias: ["gmod", "garrys mod"],              steam: 4000 },
  { ime: "NieR: Automata",            alias: ["nier automata", "nier"],           steam: 524220 }
];
