const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member) {
    const channelId = process.env.WELCOME_CHANNEL_ID;
    if (!channelId) return;

    const channel = member.guild.channels.cache.get(channelId);
    if (!channel) return;

    const embed = new EmbedBuilder()
      .setColor(0x57f287)
      .setTitle('👋 ¡Bienvenido/a!')
      .setDescription(
        `¡Hola ${member}! Bienvenido/a a **${member.guild.name}**.\n` +
        `Eres el miembro #${member.guild.memberCount}.\n\n` +
        'Revisa las reglas del servidor y pásala bien.'
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 512 }))
      .addFields(
        { name: 'Cuenta creada', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true },
      )
      .setFooter({ text: `ID: ${member.user.id}` })
      .setTimestamp();

    if (member.guild.iconURL()) {
      embed.setAuthor({
        name: member.guild.name,
        iconURL: member.guild.iconURL({ dynamic: true }),
      });
    }

    await channel.send({ embeds: [embed] });
  },
};
