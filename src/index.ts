
import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRETS!,
});

(async () => {

    // FEATURE 1: Welcome new members
    app.event("member_joined_channel", async ({ event, client }) => {

        if (event.channel === process.env.CHANNEL_ID) {

            const welcomeMessage = await client.chat.postMessage({
                channel: event.channel,
                text: `Welcome to our channel, <@${event.user}>! 🎉 We're glad you're here!`
            });

            // FEATURE 2: Automatically react to welcome messages
            if (welcomeMessage.ts) {
                await client.reactions.add({
                    channel: event.channel,
                    timestamp: welcomeMessage.ts,
                    name: "tada"
                });
            }

        }

    });

    // FEATURE 3: Secret codeword
    app.message("!secret", async ({ say }) => {

        await say(
            "🤫 You discovered the secret! Welcome to the inner circle!"
        );

    });

    // Start the bot
    await app.start(Number(process.env.PORT) || 3000);

    app.logger.info("Your Slack Bot is running!");

})();
