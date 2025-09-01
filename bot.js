import TelegramBot from 'node-telegram-bot-api'
import 'dotenv/config';
import { GiftsLowerPrice } from './helpers/api.js';
import cron from 'node-cron';
const token = process.env.TOKEN;
const bot = new TelegramBot(token, { polling: true });
const channel = process.env.CHANNEL 

const chatIDs = new Set();


cron.schedule('*/1 * * * *', async () => {

  const gifts = await GiftsLowerPrice();
  await bot.sendMessage(channel, `🐸 ${gifts.pepe_lower_price.price} TON , 🧢 ${gifts.cap_lower_price.price} TON , ❤️ ${gifts.heart_lower_price.price} TON`);
});

bot.setMyCommands([
  { command: '/start', description: 'Начать опрос' },
]);

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  chatIDs.add(chatId);
  bot.sendMessage(chatId, "Привет 👋, я буду слать тебе цены кажду минуту.");
  
});

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const gifts = await GiftsLowerPrice();
  await bot.sendMessage(chatId, `🐸 ${gifts.pepe_lower_price.price} TON , 🧢 ${gifts.cap_lower_price.price} TON , ❤️ ${gifts.heart_lower_price.price} TON`);
});
