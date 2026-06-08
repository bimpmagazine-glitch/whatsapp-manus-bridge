require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const MANUS_API_KEY = process.env.MANUS_API_KEY;
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;
const PORT = process.env.PORT || 3000;

// Endpoint de saúde
app.get('/', (req, res) => {
  res.send('Ponte WhatsApp → Manus ativa!');
});

// Endpoint para receber mensagens do Twilio WhatsApp Sandbox (POST)
app.post('/webhook', async (req, res) => {
  const body = req.body;

  console.log('Mensagem recebida do Twilio:', JSON.stringify(body, null, 2));

  const from = body.From || 'Desconhecido';
  const messageBody = body.Body || '';
  const profileName = body.ProfileName || from;

  if (messageBody) {
    // Envia direto pro Manus via API
    await sendToManus(messageBody, profileName);

    // Também notifica no Telegram como backup
    const telegramMessage = `📱 *Comando via Oakley (${profileName}):*\n${messageBody}\n\n✅ Enviado pro Manus`;
    await sendToTelegram(telegramMessage);
  }

  // Responde pro Twilio com TwiML vazio
  res.set('Content-Type', 'text/xml');
  res.send('<Response></Response>');
});

// Função para enviar mensagem direto pro Manus via API
async function sendToManus(message, sender) {
  if (!MANUS_API_KEY) {
    console.error('MANUS_API_KEY não configurada.');
    return;
  }

  try {
    const response = await axios.post('https://api.manus.ai/v2/task.sendMessage', {
      task_id: 'agent-default-main_task',
      message: { content: message }
    }, {
      headers: {
        'Content-Type': 'application/json',
        'x-manus-api-key': MANUS_API_KEY
      }
    });
    console.log('Mensagem enviada pro Manus com sucesso!', response.data);
  } catch (error) {
    console.error('Erro ao enviar pro Manus:', error.response ? error.response.data : error.message);
    // Se falhar no Manus, notifica no Telegram
    await sendToTelegram(`⚠️ Erro ao enviar pro Manus: ${error.response ? JSON.stringify(error.response.data) : error.message}`);
  }
}

// Função para enviar mensagem para o Telegram (backup/notificação)
async function sendToTelegram(message) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error('TELEGRAM_BOT_TOKEN ou TELEGRAM_CHAT_ID não configurados.');
    return;
  }

  const telegramApiUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  try {
    await axios.post(telegramApiUrl, {
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: 'Markdown'
    });
    console.log('Notificação enviada pro Telegram.');
  } catch (error) {
    console.error('Erro ao enviar pro Telegram:', error.response ? error.response.data : error.message);
  }
}

app.listen(PORT, () => {
  console.log(`Ponte WhatsApp → Manus rodando na porta ${PORT}`);
});
