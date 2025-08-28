/**
 * This script is meant to be run from the command line, and is not used
 * by the application server.  It only needs to be run a single time.
 *
 * If .env defines a DISCORD_GUILD_ID, commands will be pushed to the server
 * instead of made global.  Good for testing development before making a global
 * command.
 */

import { EXPIRE_CHANNEL, EXPIRE_COMMNAD, EXPIRE_DATE } from "./commands.js";
import "dotenv/config";
import process from "node:process";

const token = process.env.DISCORD_BOT_TOKEN;
const applicationId = process.env.DISCORD_APPLICATION_ID;

const devGuildId = process.env.DISCORD_GUILD_ID;

if (!token) {
  throw new Error(
    "The bot token environmental variable is required, and is missing.",
  );
}
if (!applicationId) {
  throw new Error(
    "The applicaton ID env variable is required, and is missing.",
  );
}

async function regsiterCommands(url) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bot ${token}`,
    },
    method: "PUT",
    body: JSON.stringify([EXPIRE_DATE, EXPIRE_COMMNAD, EXPIRE_CHANNEL]),
  });

  if (response.ok) {
    console.log("Resgitered all commands.");
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.error("Error registering commands");
    let errorText = `Error registering commands \n ${response.url}: ${response.status} ${response.statusText}`;
    try {
      const error = await response.text();
      if (error) {
        errorText = `${errorText} \n\n ${error}`;
      }
    } catch (err) {
      console.error("Error reading body from request:", err);
    }
    console.error(errorText);
  }
}

async function getExistingCommands(url) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bot ${token}`,
    },
    method: "GET",
  });

  let data = [];

  if (response.ok) {
    data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.error("Error pulling existing commands");
    let errorText = `Error retrieving commands \n ${response.url}: ${response.status} ${response.statusText}`;
    try {
      const error = await response.text();
      if (error) {
        errorText = `${errorText} \n\n ${error}`;
      }
    } catch (err) {
      console.error("Error reading body from request:", err);
    }
    throw new Error(errorText);
  }
  return data;
}

async function checkIfAlreadyRegistered(url) {
  const commands = await getExistingCommands(url);
  if (!Array.isArray(commands)) {
    throw Error("Unexpected response to GET /commands");
  }
  const commandNames = [EXPIRE_DATE, EXPIRE_COMMNAD, EXPIRE_CHANNEL].map(
    (command) => {
      return command.name;
    },
  );

  const found = commands.filter((command) =>
    commandNames.includes(command.name),
  );

  return found.length === 3;
}

const url = devGuildId
  ? `https://discord.com/api/v10/applications/${applicationId}/guilds/${devGuildId}/commands`
  : `https://discord.com/api/v10/applications/${applicationId}/commands`;

const commandsExist = await checkIfAlreadyRegistered(url);

if (!commandsExist) {
  await regsiterCommands(url);
}
