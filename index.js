const { Telegraf } = require("telegraf");

const bot = new Telegraf("8980891600:AAEdirrWB0HLH5bwLOAfEYQSmAP-hpSbl2A");

bot.start((ctx) => {
  ctx.reply("🚀 مرحباً بك في DZC Coin");
});

bot.launch();
console.log("Bot is running...");
