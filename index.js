const TelegramBot = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.on("message", (msg) => {
  console.log("وصلت رسالة:", msg.text);

  bot.sendMessage(msg.chat.id, "استلمت رسالتك 👍");
});