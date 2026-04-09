// bot.js

module.exports = function registerBotListeners(app) {

  // Listen for messages containing "hello"
  app.message(/hello/i, async ({ message, say }) => {
    await say(`👋 Hello <@${message.user}>!`);
  });

  // Listen for any message
  app.event("message", async ({ event, client }) => {
    if (event.bot_id) return;

    console.log("Message received:", event.text);
  });

  // App mention
  app.event("app_mention", async ({ event, say }) => {
    await say(`You mentioned me, <@${event.user}> 😄`);
  });

};