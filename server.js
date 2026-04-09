// server.js

require("dotenv").config();

const { App, ExpressReceiver } = require("@slack/bolt");
const registerBotListeners = require("./bot");

// Create Express receiver
const receiver = new ExpressReceiver({
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  endpoints: "/slack/events",
});

// Create Slack Bolt app
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  receiver,
});

// Register bot logic
registerBotListeners(app);

// Start server
(async () => {
  const port = process.env.PORT || 3000;

  await app.start(port);

  console.log(`⚡ Slack Bolt app running on port ${port}`);
})();