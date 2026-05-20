const { Events, ActivityType } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`✓ Bot conectado como ${client.user.tag}`);
    client.user.setActivity('el servidor', { type: ActivityType.Watching });
  },
};
