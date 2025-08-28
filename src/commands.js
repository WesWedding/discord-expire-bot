const COMMAND_OPTION_TYPE = {
  INTEGER: 4,
  CHANNEL: 7,
};

const COMMAND_OPTION_CHANNEL_TYPE = {
  GUILD_TEXT: 0,
  GUILD_FORUM: 15,
};

export const EXPIRE_CHANNEL = {
  name: "expire_channel",
  description:
    "Configure the channel(s) to observe and expire chat messages in.",
  options: [
    {
      type: COMMAND_OPTION_TYPE.CHANNEL,
      name: "channel",
      description: "The channel to monitor.",
      channel_types: [
        COMMAND_OPTION_CHANNEL_TYPE.GUILD_TEXT,
        COMMAND_OPTION_CHANNEL_TYPE.GUILD_FORUM,
      ],
    },
  ],
};

export const EXPIRE_DATE = {
  name: "expire_date",
  description:
    "Set or check the maximum age a chat message is allowed to reach (in days) before it will be deleted.",
  options: [
    {
      type: COMMAND_OPTION_TYPE.INTEGER,
      name: "days",
      description:
        'The maximum age, in days, a message in this channel can reach before "expiring."',
      min_value: 1,
      max_value: 3600,
    },
  ],
};

export const EXPIRE_COMMNAD = {
  name: "expire",
  description:
    "Delete all messages older than the configured expiration date (see `/expire_date`)",
};
