// Configuración de la API
const API_CONFIG = {
    url: 'https://chat-gpt26.p.rapidapi.com/',
    headers: {
        'Content-Type': 'application/json',
        'X-Rapidapi-Host': 'chat-gpt26.p.rapidapi.com',
        'X-Rapidapi-Key': '56d45bca67msh28b670541ea58c6p163773jsn10e236e3521f' // Tu API Key
    }
};

// Historial de conversación
let conversationHistory = [];

// Función para enviar mensaje
async function sendMessage() {
    const input = document.getElementById('userInput');
    const messagesBox = document.getElementById('messages');
    const sendBtn = document.getElementById('sendBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    
    const userMessage = input.value.trim();
    
    if (!userMessage) {
        alert('Por favor escribe un mensaje');
        return;
    }
    
    // Agregar mensaje del usuario al chat
    addMessage('user', userMessage);
    
    // Agregar al historial
    conversationHistory.push({
        role: 'user',
        content: userMessage
    });
    
    // Limpiar input
    input.value = '';
    
    // Deshabilitar botón y mostrar loader
    sendBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    try {
        // Llamar a la API
        const response = await fetch(API_CONFIG.url, {
            method: 'POST',
            headers: API_CONFIG.headers,
            body: JSON.stringify({
                model: 'GPT-5-mini',
                messages: conversationHistory
            })
        });
        
        // Log para debugging
        console.log('Response status:', response.status);
        
        const data = await response.json();
        console.log('Response data:', data);
        
        if (!response.ok) {
            // Mostrar mensaje de error más detallado
            let errorMsg = `Error HTTP ${response.status}`;
            
            if (response.status === 403) {
                errorMsg = 'Error 403: API Key inválida o sin permisos. Por favor verifica tu suscripción en RapidAPI.';
            } else if (response.status === 429) {
                errorMsg = 'Error 429: Has excedido el límite de llamadas. Espera un momento e intenta de nuevo.';
            } else if (data.message) {
                errorMsg += `: ${data.message}`;
            }
            
            throw new Error(errorMsg);
        }
        
        // Extraer la respuesta de Claude
        let botResponse = 'Lo siento, no pude obtener una respuesta.';
        
        if (data.choices && data.choices.length > 0) {
            botResponse = data.choices[0].message.content;
        } else if (data.content && data.content.length > 0) {
            botResponse = data.content[0].text;
        } else if (data.message) {
            botResponse = data.message;
        } else if (data.response) {
            botResponse = data.response;
        }
        
        // Agregar respuesta del bot al chat
        addMessage('bot', botResponse);
        
        // Agregar al historial
        conversationHistory.push({
            role: 'assistant',
            content: botResponse
        });
        
    } catch (error) {
        console.error('Error completo:', error);
        addMessage('error', error.message);
    } finally {
        // Rehabilitar botón y ocultar loader
        sendBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Función para agregar mensaje al chat
function addMessage(type, content) {
    const messagesBox = document.getElementById('messages');
    const messageDiv = document.createElement('div');
    
    if (type === 'error') {
        messageDiv.className = 'error-message';
        messageDiv.textContent = content;
    } else {
        messageDiv.className = `message ${type}-message`;
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const sender = type === 'user' ? 'Tú' : 'GPT-5';
        messageContent.innerHTML = `<strong>${sender}:</strong> ${content}`;
        
        messageDiv.appendChild(messageContent);
    }
    
    messagesBox.appendChild(messageDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
}

// Permitir enviar con Enter (Shift+Enter para nueva línea)
document.getElementById('userInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Función para limpiar chat
function clearChat() {
    const messagesBox = document.getElementById('messages');
    messagesBox.innerHTML = `
        <div class="message bot-message">
            <div class="message-content">
                <strong>GPT-5:</strong> ¡Hola! Soy GPT-5 Mini. ¿En qué puedo ayudarte hoy?
            </div>
        </div>
    `;
    conversationHistory = [];
}
