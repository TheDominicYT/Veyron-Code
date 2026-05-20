const { SlashCommandBuilder } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');
const playDl = require('play-dl');
const { getQueue, createQueue } = require('../../utils/musicQueue');
const { playSong } = require('../../utils/musicPlayer');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('Reproduce una canción de YouTube.')
    .addStringOption(option =>
      option.setName('busqueda').setDescription('Nombre o URL de la canción').setRequired(true)),

  async execute(interaction) {
    const voiceChannel = interaction.member.voice.channel;
    if (!voiceChannel) {
      return interaction.reply({
        content: '❌ Debes estar en un canal de voz para usar este comando.',
        ephemeral: true,
      });
    }

    await interaction.deferReply();

    const query = interaction.options.getString('busqueda');
    let songInfo;

    try {
      const isUrl = query.startsWith('http');
      if (isUrl) {
        const info = await playDl.video_info(query);
        songInfo = {
          title: info.video_details.title,
          url: info.video_details.url,
          duration: info.video_details.durationRaw,
          requestedBy: interaction.user.tag,
        };
      } else {
        const results = await playDl.search(query, { limit: 1 });
        if (results.length === 0) {
          return interaction.editReply('❌ No se encontraron resultados.');
        }
        songInfo = {
          title: results[0].title,
          url: results[0].url,
          duration: results[0].durationRaw,
          requestedBy: interaction.user.tag,
        };
      }
    } catch (error) {
      console.error('Error buscando canción:', error);
      return interaction.editReply('❌ Error al buscar la canción.');
    }

    let queue = getQueue(interaction.guild.id);

    if (!queue) {
      queue = createQueue(interaction.guild.id, voiceChannel, interaction.channel);
      const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: interaction.guild.id,
        adapterCreator: interaction.guild.voiceAdapterCreator,
      });
      queue.connection = connection;
      queue.songs.push(songInfo);
      await playSong(queue);
      await interaction.editReply(`🎶 Reproduciendo: **${songInfo.title}**`);
    } else {
      queue.songs.push(songInfo);
      await interaction.editReply(`📋 Añadida a la cola: **${songInfo.title}** (posición #${queue.songs.length})`);
    }
  },
};
