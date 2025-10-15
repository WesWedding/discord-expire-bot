# Discord Message Expire Bot
discord-expire-bot is a Discord app that will delete messages in a discord
channel that are older than a specific number of days.

This is useful on servers that have been around for a while and might have channels that
have accumulated sensitive information from users that you don't want searchable.

Derived from the [Discord Cloudflare Sample App](https://github.com/discord/cloudflare-sample-app)

## Resources Used
- [Discord Interactions API](https://discord.com/developers/docs/interactions/receiving-and-responding)
- [Cloudflare Workers](https://workers.cloudflare.com/) for hosting
- [Discord Cloudflare Sample App](https://github.com/discord/cloudflare-sample-app/) for a starting point to this project.

## Configuring project

### Discord App
Before starting, you'll need a [Discord app](https://discord.com/developers/applications) with the following permissions:

- `bot` with the `Send Messages` and `Use Slash Command` permissions
- `applications.commands` scope

> ⚙️ Permissions can be configured by clicking on the `OAuth2` tab and using the `URL Generator`. After a URL is generated, you can install the app by pasting that URL into your browser and following the installation flow.

### Cloudflare Account and Worker
Next, you'll need to create a Cloudflare Worker.

- Visit the [Cloudflare dashboard](https://dash.cloudflare.com/)
- Click on the `Workers` tab, and create a new service using the same name as your Discord bot

### Ngrok Account
In order to route our local developer server to a publicly-accessible endpoint,
this project uses [ngrok](https://ngrok.com/).

You will need to log in locally via `ngrok login`.

## Running Locally
After cloning this project, you will need to configure a .env file and store
your Discord app secrets within in.

Rename `example.env` to `.env` and set each variable.
- Find your dev server's [Guild Id](https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID)

1. Launch ngrok with `npm run ngrok` (requires account setup and CLI login)
2. Launch development server with `npm start`