# 🎬 CineStream

Web app multi-pagina stile Netflix realizzata con HTML, CSS e JavaScript vanilla.  
Dati forniti dalla [API pubblica di TMDB](https://developer.themoviedb.org/).

## Autori

- Inserisci qui il nome / i nomi del gruppo

---

## Come aprire il sito in locale

### Opzione 1 — Live Server (VS Code)
1. Installa l'estensione **Live Server** su VS Code.
2. Tasto destro su `index.html` → **Open with Live Server**.

### Opzione 2 — npx serve
```bash
npx serve .
```
Poi visita `http://localhost:3000`.

---

## Configurazione API key

1. Crea un account su [themoviedb.org](https://www.themoviedb.org/).
2. Vai nelle impostazioni → **API** → richiedi una chiave *Developer*.
3. Apri il file `js/config.js` e sostituisci:
   ```js
   const API_KEY = "LA_TUA_API_KEY_QUI";
   ```
   con la tua chiave reale.

> ⚠️ **Non committare mai `config.js` su repository pubblici.**  
> Il file è già incluso nel `.gitignore`.

---

## Struttura del progetto

```
progetto/
├── index.html          # Home (film + serie trending)
├── movies.html         # Pagina film popolari
├── series.html         # Pagina serie TV popolari
├── profile.html        # Pagina profilo (statica)
├── detail.html         # Dettaglio film/serie (bonus)
├── css/
│   └── style.css
└── js/
    ├── config.js       # ⚠️ API key — NON committare
    ├── api.js          # Funzioni fetch TMDB
    ├── utils.js        # Helper DOM, immagini, date
    ├── main.js         # Logica home
    ├── movies.js       # Logica pagina film
    ├── series.js       # Logica pagina serie
    └── detail.js       # Logica pagina dettaglio
```

---

## Endpoint TMDB utilizzati

| Pagina        | Endpoint                        | Descrizione                    |
|---------------|---------------------------------|--------------------------------|
| Home          | `GET /trending/movie/day`       | Film trending del giorno       |
| Home          | `GET /trending/tv/day`          | Serie trending del giorno      |
| `/movies`     | `GET /movie/popular`            | Film più popolari              |
| `/series`     | `GET /tv/popular`               | Serie TV più popolari          |
| `/detail`     | `GET /movie/{id}`               | Dettaglio singolo film         |
| `/detail`     | `GET /tv/{id}`                  | Dettaglio singola serie        |

Tutti gli endpoint usano il parametro `language=it-IT` per ottenere titoli e descrizioni in italiano.

---

## Note tecniche

- Nessun framework CSS o JS utilizzato (vanilla).
- Layout responsive tramite CSS Grid (`auto-fill`, `minmax`).
- Gestione errori con `try/catch` e messaggi in pagina.
- Immagini: URL `https://image.tmdb.org/t/p/w500{poster_path}`; placeholder se `poster_path` è `null`.
