# Verifica Agenti AI

## Descrizione del progetto

Questo progetto è una web app in Python che simula un assistente AI per la cucina. L’utente può chattare con l’applicazione per descrivere ingredienti, preferenze alimentari, numero di persone e scadenze, e ricevere in risposta suggerimenti intelligenti e ricette personalizzate.

L’obiettivo principale è dimostrare come integrare un modello AI generativo in un’applicazione reale, con un’interfaccia web semplice e un’interazione fluida tra frontend e backend.

## Cosa contiene il progetto

- Chatbot AI per la cucina
- Raccolta automatica di ingredienti, preferenze e vincoli
- Generazione di ricette personalizzate
- Interfaccia web responsive basata su Flask, HTML, CSS e JavaScript
- Integrazione con l’API di Groq per le risposte AI

## Tecnologie utilizzate

- Python 3.10+
- Flask
- Groq API
- python-dotenv
- HTML, CSS, JavaScript

## Struttura del progetto

```text
verifica_agenti_ai/
├── README.md
└── kitchen-agent/
    ├── app.py
    ├── requirements.txt
    ├── static/
    │   ├── script.js
    │   └── style.css
    └── templates/
        └── index.html
```

## Prerequisiti

Prima di eseguire il progetto, assicurati di avere installato:

- Python 3.10 o superiore
- pip
- Un account e una API key di Groq

## Installazione

1. Apri il terminale e spostati nella cartella del progetto:

```bash
cd /workspaces/verifica_agenti_ai/kitchen-agent
```

2. Crea un ambiente virtuale:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

3. Installa le dipendenze:

```bash
pip install -r requirements.txt
```

4. Crea un file `.env` nella cartella `kitchen-agent` e aggiungi la tua chiave API Groq:

```env
GROQ_API_KEY=la_tua_api_key
```



## Esecuzione

Avvia l’applicazione con uno dei seguenti comandi:

```bash
python3 app.py
```

oppure:

```bash
python3 -m flask --app app run --host 0.0.0.0 --port 5000
```

Dopo l’avvio, apri il browser all’indirizzo:

```text
http://127.0.0.1:5000/
```

## Come usare l’app

1. Apri l’interfaccia web.
2. Scrivi un messaggio come:
   - “Ho pomodori, pasta e formaggio”
   - “Vorrei una ricetta per 4 persone senza lattosio”
3. L’assistente raccoglierà informazioni utili e proporrà ricette personalizzate.

## Funzionalità principali

- Dialogo conversazionale con l’AI
- Analisi di ingredienti e preferenze
- Generazione di ricette in formato strutturato
- Supporto per la gestione di pantry, vincoli e numero di persone

## Perché questo progetto è interessante per un colloquio

Questo progetto dimostra competenze in:

- Sviluppo backend con Python e Flask
- Integrazione di API esterne
- Gestione di variabili d’ambiente
- Creazione di un’applicazione full-stack semplice ma completa
- Lavoro con AI generativa e promt engineering

## Possibili miglioramenti futuri

- Aggiungere autenticazione utente
- Salvare la cronologia delle chat
- Integrare un database per memorizzare ricette o preferenze
- Migliorare il design UI/UX
- Aggiungere supporto per immagini o ingredienti scansionati

