const { SlashCommandBuilder } = require('discord.js');
const { getQueue, deleteQueue } = require('../../utils/musicQueue');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stop')
    .setDescription('Detiene la música y sale del canal de voz.'),

  async execute(interaction) {
    const queue = getQueue(interaction.guild.id);

    if (!queue) {
      return interaction.reply({
        content: '❌ No hay ninguna canción reproduciéndose.',
        ephemeral: true,
      });
    }

    queue.songs = [];
    if (queue.player) {
      queue.player.stop();
    }
    deleteQueue(interaction.guild.id);

    await interaction.reply('⏹️ Música detenida y desconectado del canal de voz.');
  },
};
