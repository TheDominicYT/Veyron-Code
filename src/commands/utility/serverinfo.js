const { SlashCommandBuilder, EmbedBuilder, ChannelType } = require('discord.js');

const VERIFICATION_LEVELS = {
  0: 'Ninguno',
  1: 'Bajo',
  2: 'Medio',
  3: 'Alto',
  4: 'Muy alto',
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Muestra información del servidor.'),

  async execute(interaction) {
    const guild = interaction.guild;
    await guild.members.fetch();

    const textChannels = guild.channels.cache.filter(c => c.type === ChannelType.GuildText).size;
    const voiceChannels = guild.channels.cache.filter(c => c.type === ChannelType.GuildVoice).size;
    const categories = guild.channels.cache.filter(c => c.type === ChannelType.GuildCategory).size;
    const onlineMembers = guild.members.cache.filter(m => m.presence?.status !== 'offline').size;
    const botCount = guild.members.cache.filter(m => m.user.bot).size;

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle(guild.name)
      .setThumbnail(guild.iconURL({ dynamic: true, size: 256 }))
      .addFields(
        { name: 'Dueño', value: `<@${guild.ownerId}>`, inline: true },
        { name: 'Miembros', value: `${guild.memberCount} (${botCount} bots)`, inline: true },
        { name: 'En línea', value: `${onlineMembers}`, inline: true },
        { name: 'Canales de texto', value: `${textChannels}`, inline: true },
        { name: 'Canales de voz', value: `${voiceChannels}`, inline: true },
        { name: 'Categorías', value: `${categories}`, inline: true },
        { name: 'Roles', value: `${guild.roles.cache.size}`, inline: true },
        { name: 'Emojis', value: `${guild.emojis.cache.size}`, inline: true },
        { name: 'Nivel de verificación', value: VERIFICATION_LEVELS[guild.verificationLevel] || 'Desconocido', inline: true },
        { name: 'Creado el', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D> (<t:${Math.floor(guild.createdTimestamp / 1000)}:R>)` },
      )
      .setFooter({ text: `ID: ${guild.id}` })
      .setTimestamp();

    if (guild.description) {
      embed.setDescription(guild.description);
    }

    if (guild.bannerURL()) {
      embed.setImage(guild.bannerURL({ size: 1024 }));
    }

    await interaction.reply({ embeds: [embed] });
  },
};
