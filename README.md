#### PROGETTO FINALE spec. FRONTEND: "The Retro Videogame Tavern"
### repo: "progetto-finale-spec-frontend-front"

## Consegna abbreviata

Una SPA che simula l’esperienza di un utente non autenticato, che può:

-Sfogliare, cercare e filtrare record
-Confrontare più elementi tra loro
-Salvare i preferiti
❌ Non può creare, modificare o cancellare record.

## Milestone minime

# - 1 Gestione di una risorsa definita in types.ts.
# - 2 Lista dei record, che mostra solo le proprietà principali title e category, e include:
    - Barra di ricerca per cercare nei titoli (title);
    - Filtro per categoria (category);
    - Ordinamento alfabetico per title o category (A-Z e Z-A);
# - 3 Pagina di dettaglio per ogni record, con visualizzazione estesa delle sue proprietà.
# - 4 Comparatore di 2 record, visualizzati affiancati per confrontarne le caratteristiche.
# - 5 Sistema di preferiti, sempre accessibile e aggiornabile:
    - L’utente può aggiungere o rimuovere record dai preferiti in qualsiasi momento;
    - I preferiti devono essere consultabili in ogni sezione dell’app (es. tramite una sezione dedicata, un’icona fissa, o una sidebar);

## Deploy (GitHub Pages)

Online su: https://gamein3x.github.io/progetto-finale-spec-frontend-front/

- Ogni push su `main` pubblica il sito tramite `.github/workflows/deploy.yml` (in Settings → Pages la sorgente deve essere "GitHub Actions").
- In produzione i dati sono statici, presi da `backend/database/*.json`.
- In locale (`npm run dev`) si usano le API del backend indicate in `.env` con `VITE_API_URL`.
