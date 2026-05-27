const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getQueue } = require('../../utils/musicQueue');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nowplaying')
    .setDescription('Muestra la canción que se está reproduciendo.'),

  async execute(interaction) {
    const queue = getQueue(interaction.guild.id);

    if (!queue || !queue.playing || queue.songs.length === 0) {
      return interaction.reply({
        content: '❌ No hay ninguna canción reproduciéndose.',
        ephemeral: true,
      });
    }

    const song = queue.songs[0];

    const embed = new EmbedBuilder()
      .setColor(0x57f287)
      .setTitle('🎵 Reproduciendo ahora')
      .setDescription(`[${song.title}](${song.url})`)
      .addFields(
        { name: 'Duración', value: song.duration, inline: true },
        { name: 'Pedida por', value: song.requestedBy, inline: true },
        { name: 'En cola', value: `${queue.songs.length - 1} canción(es)`, inline: true },
      )
      .setFooter({ text: `Solicitado por ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
