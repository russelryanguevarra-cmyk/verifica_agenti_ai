import os
import json
import re
from flask import Flask, render_template, request, jsonify
from groq import Groq
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
api_key = os.getenv("GROQ_API_KEY")
client = Groq(api_key=api_key) if api_key else None

# Istruzioni rigorose per l'AI
SYSTEM_INSTRUCTIONS = """
Sei un assistente intelligente per la cucina. 
IMPORTANTE: Rispondi sempre esclusivamente in formato JSON. 

REGOLE DI DIALOGO:
1. Poni domande mirate su: tipo di ingredienti, quantità e scadenze.
2. Indaga sulle preferenze personali (cosa non piace, allergie, esigenze di salute).
3. Chiedi per quante persone cucinare.
4. Se ci sono conflitti (es. ha un ingrediente che non gradisce), chiedi chiarimenti.
5. Quando hai dati sufficienti e coerenti, imposta 'ready': true e proponi 3 ricette.

STRUTTURA DEL JSON DA RESTITUIRE:
{
  "message": "testo della tua risposta o domanda",
  "pantry": [{"name": "nome", "qty": "quantità", "expiring": false}],
  "constraints": ["preferenze/vincoli"],
  "people": "numero persone",
  "ready": false, 
  "recipes": [
    {
      "title": "Nome del piatto",
      "time": "Tempo",
      "ingredients": "Dosi dettagliate",
      "instructions": "Descrizione testuale della preparazione MOLTO DETTAGLIATA (almeno 5-6 passaggi)."
    }
  ]
}
"""

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    if not client:
        return jsonify({"message": "Servizio AI non disponibile: imposta GROQ_API_KEY per attivare le risposte.", "ready": False, "recipes": []})

    try:
        user_input = request.json.get("message")
        history = request.json.get("history", [])
        
        messages = [{"role": "system", "content": SYSTEM_INSTRUCTIONS}]
        # Passiamo la storia pulita
        for h in history:
            messages.append({"role": h['role'], "content": h['content']})
        messages.append({"role": "user", "content": user_input})

        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=messages,
            response_format={"type": "json_object"}
        )
        
        return completion.choices[0].message.content
    except Exception as e:
        print(f"Errore: {e}")
        return jsonify({"message": "Errore di connessione.", "ready": False, "recipes": []})

if __name__ == '__main__':
    app.run(debug=True, port=5000)