const { createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const play = require('play-dl');
const { EmbedBuilder } = require('discord.js');
const { deleteQueue } = require('./musicQueue');

async function playSong(queue) {
  if (queue.songs.length === 0) {
    deleteQueue(queue.textChannel.guild.id);
    return;
  }

  const song = queue.songs[0];

  try {
    const stream = await play.stream(song.url);
    const resource = createAudioResource(stream.stream, { inputType: stream.type });

    const player = createAudioPlayer();
    queue.player = player;
    queue.playing = true;

    player.play(resource);
    queue.connection.subscribe(player);

    const embed = new EmbedBuilder()
      .setColor(0x57f287)
      .setTitle('🎵 Reproduciendo')
      .setDescription(`[${song.title}](${song.url})`)
      .addFields(
        { name: 'Duración', value: song.duration, inline: true },
        { name: 'Pedida por', value: `${song.requestedBy}`, inline: true },
      );

    await queue.textChannel.send({ embeds: [embed] });

    player.on(AudioPlayerStatus.Idle, () => {
      queue.songs.shift();
      playSong(queue);
    });

    player.on('error', (error) => {
      console.error('Error en el reproductor:', error);
      queue.songs.shift();
      playSong(queue);
    });
  } catch (error) {
    console.error('Error reproduciendo canción:', error);
    queue.songs.shift();
    playSong(queue);
  }
}

module.exports = { playSong };
