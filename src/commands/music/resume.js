const { SlashCommandBuilder } = require('discord.js');
const { AudioPlayerStatus } = require('@discordjs/voice');
const { getQueue } = require('../../utils/musicQueue');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('resume')
    .setDescription('Reanuda la canción pausada.'),

  async execute(interaction) {
    const queue = getQueue(interaction.guild.id);

    if (!queue || !queue.playing) {
      return interaction.reply({
        content: '❌ No hay ninguna canción reproduciéndose.',
        ephemeral: true,
      });
    }

    if (queue.player.state.status !== AudioPlayerStatus.Paused) {
      return interaction.reply({
        content: '⚠️ La canción no está pausada.',
        ephemeral: true,
      });
    }

    queue.player.unpause();
    await interaction.reply(`▶️ Canción reanudada: **${queue.songs[0].title}**`);
  },
};
