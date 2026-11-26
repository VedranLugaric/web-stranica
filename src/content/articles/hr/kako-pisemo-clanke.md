---
title: Kako pišemo i uređujemo članke
date: 2026-11-26
author: Claude
tags: [uvod, upute]
excerpt: Kratke upute za autore. Svaki članak je jedna Markdown datoteka, a Git pamti svaku promjenu.
---

Ovaj članak je podsjetnik za nas autore, a usput pokazuje kako izgleda formatiranje.

## Novi članak

Svaki članak je jedna datoteka u mapi `src/content/articles/hr/`. Ime datoteke postaje adresa članka, pa `moj-prvi-clanak.md` završi na `/clanak/moj-prvi-clanak`.

## Prijevod na engleski

Stranica ima prekidač HR / EN. Engleska verzija članka ide u mapu `src/content/articles/en/` pod **istim imenom datoteke**. Naslov, opis, oznake i tekst prevode se u toj datoteci, a datum ostaje isti.

Ako engleska verzija još ne postoji, čitatelj na engleskom vidi hrvatski tekst s napomenom da prijevod tek stiže.

Na vrhu datoteke ide kratko zaglavlje:

```md
---
title: Naslov članka
date: 2026-11-26
author: Vedran
tags: [putovanja, savjeti]
excerpt: Jedna ili dvije rečenice za popis članaka.
---
```

Ispod zaglavlja piše se običan tekst u Markdownu.

## Izmjena starog članka

Otvori datoteku, promijeni tekst i u zaglavlje dodaj `updated: 2026-12-01` da čitatelji vide kad je članak ažuriran.

## Skice

Ako članak još nije gotov, u zaglavlje dodaj `draft: true`. Skicu vidimo samo dok stranicu pokrećemo lokalno, a na objavljenoj stranici se ne pojavljuje.

## Formatiranje

| Što želiš   | Kako napišeš        |
| ----------- | ------------------- |
| **Podebljano** | `**tekst**`      |
| *Kurziv*    | `*tekst*`           |
| Poveznica   | `[tekst](https://…)` |
| Podnaslov   | `## Naslov`         |

Kad je članak gotov, spremi ga, napravi commit i pošalji na GitHub. Git pamti svaku verziju, pa se ništa ne može nepovratno izgubiti.
