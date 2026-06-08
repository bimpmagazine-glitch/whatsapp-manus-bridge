# Ponte WhatsApp Business API <-> Telegram

Este projeto implementa um servidor Node.js com Express que atua como uma ponte entre o WhatsApp Business API e o Telegram. Ele recebe mensagens do WhatsApp via webhook e as reencaminha automaticamente para um chat específico no Telegram usando a API do Telegram Bot.

## Requisitos

- Node.js (versão 16 ou superior)
- Conta de Desenvolvedor Meta com acesso ao WhatsApp Business API
- Um Bot do Telegram e o ID do chat para onde as mensagens serão enviadas

## Configuração

1.  **Clone o repositório:**

    ```bash
    git clone https://github.com/seu-usuario/whatsapp-telegram-bridge.git
    cd whatsapp-telegram-bridge
    ```

2.  **Instale as dependências:**

    ```bash
    npm install
    ```

3.  **Variáveis de Ambiente:**

    Crie um arquivo `.env` na raiz do projeto, baseado no `.env.example`, e preencha com suas credenciais:

    ```ini
    WHATSAPP_VERIFY_TOKEN=SEU_TOKEN_DE_VERIFICACAO_DO_WHATSAPP
    WHATSAPP_ACCESS_TOKEN=SEU_TOKEN_DE_ACESSO_DO_WHATSAPP_BUSINESS_API
    TELEGRAM_BOT_TOKEN=SEU_TOKEN_DO_BOT_TELEGRAM
    TELEGRAM_CHAT_ID=SEU_ID_DO_CHAT_TELEGRAM
    PORT=3000
    ```

    -   `WHATSAPP_VERIFY_TOKEN`: Um token de sua escolha para verificar o webhook do WhatsApp. Você o configurará na plataforma Meta.
    -   `WHATSAPP_ACCESS_TOKEN`: O token de acesso permanente da sua aplicação Meta para interagir com o WhatsApp Business API.
    -   `TELEGRAM_BOT_TOKEN`: O token HTTP do seu bot do Telegram, obtido com o BotFather.
    -   `TELEGRAM_CHAT_ID`: O ID do chat (pode ser um usuário ou grupo) para onde as mensagens do WhatsApp serão enviadas. Para obter o ID de um chat, você pode encaminhar uma mensagem para o bot `@get_id_bot` no Telegram.
    -   `PORT`: A porta em que o servidor Express será executado (padrão: 3000).

4.  **Configuração do Webhook do WhatsApp Business API:**

    No painel de desenvolvedor da Meta, configure o webhook para sua aplicação:

    -   **URL do Webhook:** `https://seu-dominio.com/webhook` (substitua `seu-dominio.com` pelo domínio público onde seu servidor estará rodando. Você pode usar ferramentas como `ngrok` para testes locais).
    -   **Verify Token:** Use o mesmo valor que você definiu para `WHATSAPP_VERIFY_TOKEN` no seu arquivo `.env`.
    -   **Campos de Assinatura:** Assine os campos `messages`.

## Como Executar

Para iniciar o servidor, execute o seguinte comando:

```bash
npm start
```

O servidor estará rodando na porta especificada em seu arquivo `.env` (padrão: 3000).

## Como Funciona

1.  O servidor Express escuta requisições na porta configurada.
2.  O endpoint `GET /webhook` é usado pelo Meta para verificar a URL do webhook durante a configuração.
3.  O endpoint `POST /webhook` recebe as notificações de novas mensagens do WhatsApp Business API.
4.  Ao receber uma mensagem de texto, o servidor extrai o conteúdo e o remetente.
5.  A mensagem é então formatada e enviada para o chat do Telegram especificado usando a API do Telegram Bot (`sendMessage`).

## Estrutura do Projeto

```
whatsapp-telegram-bridge/
├── .env.example
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Licença

Este projeto está licenciado sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes. (Nota: O arquivo LICENSE não está incluído neste exemplo, mas é uma boa prática adicioná-lo.)
