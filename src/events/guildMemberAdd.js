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
        `Eres el miembro #${member.guild.memberCount}.`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .setTimestamp();

    await channel.send({ embeds: [embed] });
  },
};
