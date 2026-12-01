# NYT Clone

Clone della home page del New York Times realizzato in React come progetto del master.

**Demo:** (link al deploy)

## Funzionalità

- Home con articolo principale, elenco notizie e sidebar "Più letti"
- Pagine per sezione (U.S., World, Business, Arts, Tech, Science, Sports)
- Ricerca articoli per titolo e descrizione
- Salvataggio articoli con pagina "Salvati", persistente dopo il ricarico
- Tema chiaro e scuro, persistente dopo il ricarico
- Iscrizione alla newsletter con validazione dell'email
- Layout responsive

## Tecnologie

- **React** con **Vite**
- **React Router** per la navigazione tra le pagine
- **Axios** per le richieste HTTP
- **Redux Toolkit** per gli articoli salvati
- **Context API** per il tema
- **CSS Modules** e variabili CSS per lo stile
- **localStorage** per la persistenza dei dati

## Struttura

```
src/
  api/          chiamate HTTP (nytApi.js)
  components/
    layout/     Header, TopBar, Masthead, SectionNav, Footer, Layout, NewsletterForm
    articles/   ArticleCard, HeroArticle, Sidebar
  context/      ThemeContext
  pages/        Home, Section, Search, Saved
  store/        store Redux e savedSlice
  styles/       stili globali
  utils/        elenco delle sezioni
public/data/    dati in formato NYT
```

## Nota sui dati

Il portale developer.nytimes.com non accetta più nuove registrazioni, quindi non è possibile ottenere una chiave API. L'app legge file JSON locali (`public/data/`) con lo stesso formato delle risposte ufficiali di Top Stories e Most Popular, tramite vere richieste Axios.

Tutte le chiamate sono in `src/api/nytApi.js`: per passare all'API reale basta modificare quel file (indirizzo e chiave), senza toccare componenti e pagine.

## Avvio in locale

```
npm install
npm run dev
```
