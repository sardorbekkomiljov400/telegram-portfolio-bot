const TelegramBot = require("node-telegram-bot-api");
const { token, orderChannelId } = require("./config");

// Botni ishga tushirish
const bot = new TelegramBot(token, { polling: true });

// Inline menu
const mainMenu = [
  [{ text: "👨‍💻 Men haqimda", callback_data: "about" }],
  [{ text: "🧰 Portfolio", callback_data: "portfolio" }],
  [{ text: "💰 Narxlar", callback_data: "price" }],
  [{ text: "📩 Zakaz berish", callback_data: "order" }],
  [{ text: "📞 Aloqa", callback_data: "contact" }]
];

// /start
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "👋 Salom! Men Frontend Developer botiman. Quyidagilardan birini tanlang 👇", {
    reply_markup: { inline_keyboard: mainMenu }
  });
});

// Callback query
bot.on("callback_query", (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data === "about") bot.sendMessage(chatId, "👨‍💻 Men haqimda: Frontend Developer");
  if (data === "portfolio") bot.sendMessage(chatId, "🧰 Portfolio: https://port-folo.vercel.app/");
  if (data === "price") bot.sendMessage(chatId, "💰 Narxlar: Landing 100$, Corporate 300$");
  if (data === "contact") bot.sendMessage(chatId, "📞 Aloqa: @username, email@gmail.com");

  if (data === "order") {
    bot.sendMessage(chatId, "📩 Zakazingni yozing, men uni kanalga yuboraman:");
    bot.once("message", (msg) => {
      const orderText = `📥 Yangi zakaz:\n\n👤 Foydalanuvchi: ${msg.from.username || msg.from.first_name}\n📝 Zakaz: ${msg.text}`;
      // Kanalga yuborish, username bilan
      bot.sendMessage(orderChannelId, orderText);
      bot.sendMessage(chatId, "✅ Zakazing qabul qilindi va kanalga yuborildi!");
    });
  }
});