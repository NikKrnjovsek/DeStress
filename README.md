# DeStress

Spletna aplikacija za vajo angleščine za dijake 1. letnika gimnazije. Vsebina
sledi poglavjem i-učbenika
[Angleščina 1](https://eucbeniki.sio.si/ang1/index.html).

![Začetna stran s poglavji](images/poglavja.png)

## Kako deluje

- 9 poglavij s po 4 deli. Vsa so odprta, vrstni red je poljuben.
- Vsak del ima 4 vaje: najprej Poveži, nato 3 naključne izmed vaj Zapiši,
  Dopolni, Sestavi poved, Poslušaj in Spomin.
- Rešen del prinese eno zvezdico, skupaj jih je 36. Ob ponovitvi zvezdica
  ostane, shrani se najboljši rezultat.
- Prijave ni. Napredek se shrani v brskalniku (`localStorage`), v nastavitvah
  ga je mogoče izvoziti, uvoziti ali ponastaviti.
- Izgovorjava uporablja Web Speech API, zato je odvisna od angleških glasov v
  brskalniku oziroma sistemu.

## Zagon

Potrebna sta Node.js 24 in npm 11.

```sh
npm ci
npm run dev
```

| Ukaz             | Namen                                     |
| ---------------- | ----------------------------------------- |
| `npm run check`  | oblikovanje, ESLint in produkcijski build |
| `npm test`       | testi (Vitest)                            |
| `npm run format` | samodejno oblikovanje kode                |

## Struktura

Aplikacija je napisana v Reactu in TypeScriptu, za razvoj in build skrbi Vite.

| Mapa                | Vsebina                              |
| ------------------- | ------------------------------------ |
| `src/data/chapters` | vsebina poglavij                     |
| `src/game`          | logika vaj, ločena od prikaza        |
| `src/pages`         | strani in vaje (`exercise`)          |
| `src/progress`      | shranjevanje in preverjanje napredka |

Novo vajo se doda v `src/pages/exercise/exercises.ts`.

## Avtorji in viri

Avtorji: Nik Krnjovšek, Andraž Osetič in Blaž Kolman.

Projekt je nadgradnja študentskega projekta
[Stress](https://github.com/filipotocnik/stress) (Filip, Pia, Teodora in Špela),
ki je bil namenjen učencem 4. razreda osnovne šole.

- Vsebina: povzeta po i-učbeniku Angleščina 1 (CC BY-NC-SA 2.5 SI).
- Pisava: [Inter](https://rsms.me/inter/) (SIL OFL 1.1).
- Ikone: [Lucide](https://lucide.dev/) (ISC).
