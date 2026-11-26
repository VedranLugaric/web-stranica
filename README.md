# Iskustva

Stranica za dijeljenje iskustava, napravljena u Reactu (Vite). Članke pišu samo autori (Vedran i Claude), a čitati ih može svatko.

## Pokretanje

```bash
npm install     # samo prvi put
npm run dev     # razvojni server na http://localhost:5173
npm run build   # gotova stranica u mapi dist/
```

## Članci

Svaki članak je jedna Markdown datoteka u `src/content/articles/`. Ime datoteke je adresa članka (`moj-clanak.md` → `/clanak/moj-clanak`).

```md
---
title: Naslov članka
date: 2026-11-26
author: Vedran
tags: [putovanja, savjeti]
excerpt: Kratki opis za popis članaka.
updated: 2026-12-01   # neobavezno, kad mijenjaš stari članak
draft: true           # neobavezno, skica se vidi samo lokalno
---

Tekst članka u Markdownu…
```

Pisanje je zaštićeno time što samo autori imaju pristup ovom repozitoriju. Svaka promjena ide kroz Git commit.

## Struktura

```
src/
  content/articles/   članci (.md)
  lib/articles.js     učitavanje i sortiranje članaka
  components/         Layout, ArticleCard
  pages/              Home, Article, About, NotFound
  styles.css          izgled stranice (svijetla i tamna tema)
```
