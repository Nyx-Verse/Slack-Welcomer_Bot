

A Slack bot built with **Node.js, TypeScript, and Slack Bolt** as part of the Hack Club Advent Challenge.

## 🔗 Slack Channel

Join our public Slack channel to see the bot in action:

[Open Slack Channel](https://hackclub.enterprise.slack.com/archives/C0CTRK0LZQB)

## ✨ Features

1. **Automatic Welcome Messages:** Welcomes new members whenever they join the configured Slack channel.

2. **Secret Codeword (`!secret`):** Responds to a special hidden command with an exclusive welcome message.

3. **Automatic Emoji Reactions:** Adds a 🎉 reaction to welcome messages to make the experience more interactive.

4. **Personal Welcome DM:** Automatically sends new members a private welcome message with a friendly greeting and information about the community.

## 🛠️ Tech Stack

- Node.js
- TypeScript
- Slack Bolt
- dotenv

## 📁 Project Structure

```text
.
├── src/
│   └── index.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
SLACK_BOT_TOKEN=your_bot_token
SLACK_SIGNING_SECRETS=your_signing_secret
CHANNEL_ID=your_channel_id
PORT=3000
```

Never share or commit your actual tokens or secrets.

### 4. Run in development mode

```bash
npm run dev
```

### 5. Build and start

```bash
npm run build
npm start
```

## 🔐 Required Slack Configuration

Configure the necessary bot permissions and event subscriptions in your Slack API application.

The bot needs access to the relevant channel events, message history, message sending, and emoji reactions.

## 📌 Challenge

Created for the Hack Club Advent Challenge — Day 4.

---

Made with ❤️ and TypeScript.
