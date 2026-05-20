const { SlashCommandBuilder } = require('discord.js');
const { getQueue } = require('../../utils/musicQueue');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('skip')
    .setDescription('Salta la canción actual.'),

  async execute(interaction) {
    const queue = getQueue(interaction.guild.id);

    if (!queue || !queue.playing) {
      return interaction.reply({
        content: '❌ No hay ninguna canción reproduciéndose.',
        ephemeral: true,
      });
    }

    const skipped = queue.songs[0];
    queue.player.stop();

    await interaction.reply(`⏭️ Canción saltada: **${skipped.title}**`);
  },
};
