import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Svi tekstovi sučelja na oba jezika.
// Ključevi su isti, a vrijednost može biti tekst ili funkcija (za tekst s brojevima).
const dictionary = {
  hr: {
    'brand.script': 'iz života vjenčanja',
    'brand.home': 'Iskustva, naslovnica',
    'nav.articles': 'Članci',
    'nav.about': 'O nama',
    'nav.write': 'Piši mi',
    'nav.menu': 'Izbornik',
    'lang.label': 'Jezik',
    'footer.authors': 'Pišu Iskustva',

    'home.eyebrow': 'Članci i zapisi',
    'home.title': ['Iskustva iz prve ', 'ruke', ',', 'zapisana ', 'bez', ' uljepšavanja.'],
    'home.lead':
      'Mjesto gdje dijelimo ono što smo naučili, isprobali i proživjeli. Bez reklama i bez buke, samo članci koje vrijedi pročitati.',
    'home.read': 'Čitaj članke',
    'home.about': 'O nama',
    'home.listEyebrow': 'Svi članci',
    'home.listTitle': ['Što smo ', 'naučili', ' do sada'],
    'home.search': 'Pretraži članke',
    'home.all': 'Sve',
    'home.filterLabel': 'Kategorije',
    'home.uncategorized': 'Ostalo',
    'home.count': (n) => {
      const d = n % 10, h = n % 100
      if (d === 1 && h !== 11) return `${n} priča`
      if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return `${n} priče`
      return `${n} priča`
    },
    'home.empty': 'Nema članaka koji odgovaraju pretrazi.',

    'article.back': '← Svi članci',
    'article.minutes': (n) => `${n} min čitanja`,
    'article.updated': 'Ažurirano',
    'article.draft': 'skica',
    'article.older': '← Stariji',
    'article.newer': 'Noviji →',
    'article.fallback': 'Ovaj članak još nije preveden na hrvatski, pa ga prikazujemo na izvornom jeziku.',

    'about.eyebrow': 'O nama',
    'about.title': ['Malo ', 'iskustva', ',', 'puno ', 'iskrenosti', '.'],
    'about.lead':
      'Iskustva je mala stranica za dijeljenje stvari koje smo naučili na teži način, kako bi ih drugi mogli naučiti lakše.',
    'about.howEyebrow': 'Kako radimo',
    'about.points': [
      {
        title: 'Pišemo samo ono što smo sami prošli.',
        text: 'Nema prepričavanja tuđih savjeta. Svaki članak nastaje iz nečega što smo isprobali, pogriješili ili naučili na svojoj koži.',
      },
      {
        title: 'Pišu samo dva autora.',
        text: 'Članke pišemo Vedran i Claude. Čitati ih može svatko, a pisanje ostaje zatvoreno kako bi kvaliteta ostala ista.',
      },
      {
        title: 'Svaka izmjena ostaje zapisana.',
        text: 'Članci žive u Git repozitoriju, pa uvijek znamo tko je što promijenio i kada, a svaku staru verziju možemo vratiti.',
      },
    ],

    'write.eyebrow': 'Piši mi',
    'write.heading': ['Imaš ', 'iskustvo', ' koje vrijedi', 'podijeliti s ', 'nama', '?'],
    'write.lead':
      'Pošalji nam svoju priču. Pročitat ćemo svaku, a najbolje ćemo uz tvoje dopuštenje objaviti kao članak, pa možeš postati jedan od autora.',
    'write.formEyebrow': 'Tvoja priča',
    'write.title': 'Naslov',
    'write.summary': 'Sažetak',
    'write.summaryHint': 'Dvije-tri rečenice o čemu se radi.',
    'write.story': 'Priča',
    'write.when': 'Kada se dogodilo',
    'write.whenHint': 'npr. ljeto 2024.',
    'write.where': 'Gdje se dogodilo',
    'write.whereHint': 'npr. Zagreb',
    'write.name': 'Ime',
    'write.email': 'E-mail za odgovor',
    'write.note': 'E-mail koristimo samo da ti odgovorimo. Ništa ne objavljujemo bez tvog dopuštenja.',
    'write.send': 'Pošalji priču',
    'write.sending': 'Šaljem…',
    'write.sent': 'Hvala! Priča je poslana. Javit ćemo ti se na e-mail čim je pročitamo.',
    'write.error': 'Slanje nije uspjelo. Pokušaj ponovno za koju minutu.',
    'write.inactive': 'Slanje priča još nije uključeno. Pokušaj ponovno uskoro.',

    'notFound.eyebrow': 'Greška 404',
    'notFound.title': ['Ovdje ', 'nema', ' ničega.'],
    'notFound.lead': 'Članak koji tražiš ne postoji ili je premješten.',
    'notFound.back': 'Natrag na članke',

    'meta.title': 'Iskustva iz života vjenčanja',
    'meta.description': 'Članci i iskustva iz prve ruke.',
  },

  en: {
    'brand.script': 'from wedding life',
    'brand.home': 'Iskustva, home',
    'nav.articles': 'Articles',
    'nav.about': 'About',
    'nav.write': 'Write to me',
    'nav.menu': 'Menu',
    'lang.label': 'Language',
    'footer.authors': 'Written by Iskustva',

    'home.eyebrow': 'Articles and notes',
    'home.title': ['Lessons from ', 'real', ' life,', 'written ', 'without', ' the gloss.'],
    'home.lead':
      'A place where we share what we have learned, tried and lived through. No ads and no noise, just articles worth reading.',
    'home.read': 'Read articles',
    'home.about': 'About us',
    'home.listEyebrow': 'All articles',
    'home.listTitle': ['What we have ', 'learned', ' so far'],
    'home.search': 'Search articles',
    'home.all': 'All',
    'home.filterLabel': 'Categories',
    'home.uncategorized': 'Other',
    'home.count': (n) => (n === 1 ? '1 story' : `${n} stories`),
    'home.empty': 'No articles match your search.',

    'article.back': '← All articles',
    'article.minutes': (n) => `${n} min read`,
    'article.updated': 'Updated',
    'article.draft': 'draft',
    'article.older': '← Older',
    'article.newer': 'Newer →',
    'article.fallback': 'This article has not been translated into English yet, so it is shown in its original language.',

    'about.eyebrow': 'About',
    'about.title': ['A little ', 'wisdom', ',', 'a lot of ', 'honesty', '.'],
    'about.lead':
      'Iskustva (Croatian for "experiences") is a small site for sharing the things we learned the hard way, so that others can learn them the easy way.',
    'about.howEyebrow': 'How we work',
    'about.points': [
      {
        title: 'We only write about what we have lived.',
        text: 'No retelling of other people’s advice. Every article comes from something we tried, got wrong or learned first-hand.',
      },
      {
        title: 'Only two authors write here.',
        text: 'Articles are written by Vedran and Claude. Anyone can read them, while writing stays closed so the quality stays consistent.',
      },
      {
        title: 'Every change is on record.',
        text: 'Articles live in a Git repository, so we always know who changed what and when, and any earlier version can be restored.',
      },
    ],

    'write.eyebrow': 'Write to me',
    'write.heading': ['Got a ', 'story', ' worth', 'sharing with ', 'us', '?'],
    'write.lead':
      'Send us your story. We read every one, and with your permission we will publish the best as articles, so you could become one of the authors.',
    'write.formEyebrow': 'Your story',
    'write.title': 'Title',
    'write.summary': 'Summary',
    'write.summaryHint': 'Two or three sentences on what it is about.',
    'write.story': 'Story',
    'write.when': 'When it happened',
    'write.whenHint': 'e.g. summer 2024',
    'write.where': 'Where it happened',
    'write.whereHint': 'e.g. Zagreb',
    'write.name': 'Name',
    'write.email': 'Email for replies',
    'write.note': 'We only use your email to reply. Nothing is published without your permission.',
    'write.send': 'Send story',
    'write.sending': 'Sending…',
    'write.sent': 'Thank you! Your story has been sent. We will email you as soon as we have read it.',
    'write.error': 'Sending failed. Please try again in a minute.',
    'write.inactive': 'Story submissions are not switched on yet. Please try again soon.',

    'notFound.eyebrow': 'Error 404',
    'notFound.title': ['Nothing ', 'here', ', sorry.'],
    'notFound.lead': 'The article you are looking for does not exist or has been moved.',
    'notFound.back': 'Back to articles',

    'meta.title': 'Iskustva from wedding life',
    'meta.description': 'First-hand articles and experiences.',
  },
}

export const LANGUAGES = ['hr', 'en']
const STORAGE_KEY = 'iskustva-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(saved)) return saved
  } catch {
    // localStorage nije dostupan (npr. privatni način rada)
  }
  return 'hr'
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // nije bitno ako se ne može spremiti
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', dictionary[lang]['meta.description'])
  }, [lang])

  const t = useCallback(
    (key, ...args) => {
      const value = dictionary[lang][key] ?? dictionary.hr[key] ?? key
      return typeof value === 'function' ? value(...args) : value
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage mora biti unutar LanguageProvider')
  return ctx
}

// Naslov s rukopisnim naglascima. Dijelovi idu u parovima redaka:
// [običan, naglašen, običan, običan, naglašen, običan] → dva retka.
export function ScriptTitle({ parts }) {
  const lines = []
  for (let i = 0; i < parts.length; i += 3) lines.push(parts.slice(i, i + 3))
  return lines.map(([before, accent, after], i) => (
    <span key={i}>
      {i > 0 && <br />}
      {before}
      <span className="script">{accent}</span>
      {after}
    </span>
  ))
}
