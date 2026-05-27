const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.GuildMemberRemove,
  async execute(member) {
    const channelId = process.env.WELCOME_CHANNEL_ID;
    if (!channelId) return;

    const channel = member.guild.channels.cache.get(channelId);
    if (!channel) return;

    const roles = member.roles.cache
      .filter(r => r.id !== member.guild.id)
      .map(r => `${r}`)
      .join(', ') || 'Ninguno';

    const embed = new EmbedBuilder()
      .setColor(0xed4245)
      .setTitle('👋 ¡Adiós!')
      .setDescription(
        `**${member.user.tag}** ha salido del servidor.\n` +
        `Ahora somos **${member.guild.memberCount}** miembros.`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .addFields(
        { name: 'Se unió el', value: member.joinedAt ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>` : 'Desconocido', inline: true },
        { name: 'Roles que tenía', value: roles.length > 1024 ? roles.slice(0, 1021) + '...' : roles },
      )
      .setFooter({ text: `ID: ${member.user.id}` })
      .setTimestamp();

    await channel.send({ embeds: [embed] });
  },
};
