# NYT Clone

Clone della home page del New York Times realizzato in React come progetto del master.

- **Demo:** https://nyt-clone-francesco.netlify.app
- **Codice:** https://github.com/francescoingallati/nyt-clone

## Funzionalità

- Home con articolo principale, elenco notizie e sidebar "Più letti"
- Pagine per sezione (U.S., World, Business, Arts, Tech, Science, Sports)
- Ricerca articoli per titolo e descrizione
- Salvataggio articoli con pagina "Salvati", persistente dopo il ricarico
- Tema chiaro e scuro, persistente dopo il ricarico
- Iscrizione alla newsletter con validazione dell'email
- Login didattico (nome + email salvati solo nel browser) che protegge la pagina "Salvati"
- Pagina 404 per gli indirizzi inesistenti
- Layout responsive

## Tecnologie

- **React** con **Vite**
- **React Router** per la navigazione tra le pagine
- **Axios** per le richieste HTTP
- **Redux Toolkit** per gli articoli salvati e il login
- **Context API** per il tema
- **CSS Modules** e variabili CSS per lo stile
- **localStorage** per la persistenza dei dati

## Struttura

```
src/
  api/          chiamate HTTP (nytApi.js)
  components/   ProtectedRoute (accesso a /saved solo dopo il login)
    layout/     Header, TopBar, Masthead, SectionNav, Footer, Layout, NewsletterForm
    articles/   ArticleCard, HeroArticle, Sidebar
  context/      ThemeContext
  pages/        Home, Section, Search, Saved, Login
  store/        store Redux, savedSlice e authSlice
  styles/       stili globali
  hooks/        useArticles, useTheme
  utils/        sezioni, localStorage, controllo email
public/data/    dati in formato NYT
public/_redirects  regola per Netlify (le rotte di React funzionano anche ricaricando)
```

## Nota sui dati

Il portale developer.nytimes.com non accetta più nuove registrazioni, quindi non è possibile ottenere una chiave API. L'app legge file JSON locali (`public/data/`) con lo stesso formato delle risposte ufficiali di Top Stories e Most Popular, tramite vere richieste Axios.

Tutte le chiamate sono in `src/api/nytApi.js`: per passare all'API reale basta modificare quel file (indirizzo e chiave), senza toccare componenti e pagine.

## Avvio in locale

```
npm install
npm run dev
```

## Deploy

Il sito è pubblicato su Netlify, collegato al repository GitHub: a ogni `git push` sul ramo `main` Netlify esegue `npm run build` e pubblica la cartella `dist`.
