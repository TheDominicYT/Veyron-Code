const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getQueue } = require('../../utils/musicQueue');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('queue')
    .setDescription('Muestra la cola de canciones.'),

  async execute(interaction) {
    const queue = getQueue(interaction.guild.id);

    if (!queue || queue.songs.length === 0) {
      return interaction.reply({
        content: '📭 La cola está vacía.',
        ephemeral: true,
      });
    }

    const songList = queue.songs
      .map((song, index) => {
        const prefix = index === 0 ? '▶️' : `${index}.`;
        return `${prefix} [${song.title}](${song.url}) — ${song.duration}`;
      })
      .slice(0, 10)
      .join('\n');

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle('📋 Cola de Reproducción')
      .setDescription(songList)
      .setFooter({ text: `${queue.songs.length} canción(es) en total` });

    await interaction.reply({ embeds: [embed] });
  },
};
