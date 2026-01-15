let chatHistory = [];

async function sendMessage() {
    const input = document.getElementById('user-msg');
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage('user', msg);
    input.value = '';

    const response = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, history: chatHistory })
    });

    const data = await response.json();
    
    // Aggiorna Sidebar
    updateSidebar(data.pantry, data.constraints, data.people);
    
    // Risposta testuale
    appendMessage('agent', data.message);

    // Se l'agente è pronto, genera le card
    if (data.ready === true && data.recipes && data.recipes.length > 0) {
        displayRecipes(data.recipes);
    }

    // Aggiorna cronologia
    chatHistory.push({ role: 'user', content: msg });
    chatHistory.push({ role: 'assistant', content: data.message });
}

function updateSidebar(pantry, constraints, people) {
    const pList = document.getElementById('pantry-list');
    pList.innerHTML = (pantry || []).map(i => `
        <li><strong>${i.name}</strong> - ${i.qty || 'q.b.'} ${i.expiring ? '⚠️' : ''}</li>
    `).join('');
    
    const cList = document.getElementById('constraints-list');
    let html = (constraints || []).map(c => `<li class="tag-pref">🚫 ${c}</li>`).join('');
    if (people) html += `<li class="tag-people">👥 Persone: ${people}</li>`;
    cList.innerHTML = html;
}

function displayRecipes(recipes) {
    const win = document.getElementById('chat-window');
    
    const header = document.createElement('div');
    header.innerHTML = `<h2 style="color:#27ae60; text-align:center; margin:30px 0 10px 0;">👨‍🍳 Ecco le 3 ricette complete:</h2>`;
    win.appendChild(header);

    recipes.forEach(r => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        // Estrazione sicura
        const title = r.title || r.name || "Ricetta";
        const time = r.time || "N/D";
        const ingredients = r.ingredients || "Ingredienti non disponibili";
        const instructions = r.instructions || r.description || "Preparazione non disponibile";

        card.innerHTML = `
            <div class="recipe-card-header">
                <h3 style="margin:0;">${title}</h3>
                <span class="badge">⏱ ${time}</span>
            </div>
            <div class="recipe-card-body">
                <div class="recipe-section">
                    <h4>🛒 Ingredienti e Quantità</h4>
                    <div class="text-content">${ingredients}</div>
                </div>
                <div class="recipe-section">
                    <h4>👨‍🍳 Metodo di Preparazione</h4>
                    <div class="text-content">${instructions}</div>
                </div>
            </div>
        `;
        win.appendChild(card);
    });
    
    // Scroll fluido alla fine
    setTimeout(() => {
        win.scrollTo({ top: win.scrollHeight, behavior: 'smooth' });
    }, 100);
}

function appendMessage(sender, text) {
    const win = document.getElementById('chat-window');
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.innerText = text;
    win.appendChild(div);
    win.scrollTop = win.scrollHeight;
}

document.getElementById('user-msg').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});