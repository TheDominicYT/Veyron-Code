const { SlashCommandBuilder } = require('discord.js');
const { AudioPlayerStatus } = require('@discordjs/voice');
const { getQueue } = require('../../utils/musicQueue');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pause')
    .setDescription('Pausa la canción actual.'),

  async execute(interaction) {
    const queue = getQueue(interaction.guild.id);

    if (!queue || !queue.playing) {
      return interaction.reply({
        content: '❌ No hay ninguna canción reproduciéndose.',
        ephemeral: true,
      });
    }

    if (queue.player.state.status === AudioPlayerStatus.Paused) {
      return interaction.reply({
        content: '⚠️ La canción ya está pausada. Usa `/resume` para reanudarla.',
        ephemeral: true,
      });
    }

    queue.player.pause();
    await interaction.reply(`⏸️ Canción pausada: **${queue.songs[0].title}**`);
  },
};
