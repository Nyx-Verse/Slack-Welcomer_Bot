import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRETS!,
});

(async () => {

    app.event("member_joined_channel", async ({ event, client }) => {

        if (event.channel === process.env.CHANNEL_ID) {

            await client.chat.postMessage({
                channel: event.channel,
                text: `Welcome to our channel, <@${event.user}>! 🎉 We're glad you're here!`
            });

        }

    });

    await app.start(Number(process.env.PORT) || 3000);

    app.logger.info("Your Slack Bot is running!");

})();