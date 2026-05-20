const { Collection } = require('discord.js');

const queues = new Collection();

function getQueue(guildId) {
  return queues.get(guildId) || null;
}

function createQueue(guildId, voiceChannel, textChannel) {
  const queue = {
    voiceChannel,
    textChannel,
    connection: null,
    player: null,
    songs: [],
    playing: false,
  };
  queues.set(guildId, queue);
  return queue;
}

function deleteQueue(guildId) {
  const queue = queues.get(guildId);
  if (queue) {
    if (queue.connection) {
      queue.connection.destroy();
    }
    queues.delete(guildId);
  }
}

module.exports = { getQueue, createQueue, deleteQueue };
