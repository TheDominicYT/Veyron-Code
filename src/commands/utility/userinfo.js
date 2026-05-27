const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const STATUS_LABELS = {
  online: '🟢 En línea',
  idle: '🟡 Ausente',
  dnd: '🔴 No molestar',
  offline: '⚫ Desconectado',
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Muestra información de un usuario.')
    .addUserOption(option =>
      option.setName('usuario').setDescription('Usuario a consultar')),

  async execute(interaction) {
    const user = interaction.options.getUser('usuario') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    const embed = new EmbedBuilder()
      .setColor(member?.displayHexColor || 0x5865f2)
      .setTitle(`Información de ${user.tag}`)
      .setThumbnail(user.displayAvatarURL({ dynamic: true, size: 256 }))
      .addFields(
        { name: 'ID', value: user.id, inline: true },
        { name: 'Cuenta creada', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: true },
      );

    if (member) {
      embed.addFields(
        { name: 'Se unió al servidor', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true },
        { name: 'Apodo', value: member.nickname || 'Ninguno', inline: true },
        { name: 'Roles', value: member.roles.cache.filter(r => r.id !== interaction.guild.id).map(r => `${r}`).join(', ') || 'Ninguno' },
      );

      const presence = member.presence;
      const statusLabel = presence ? (STATUS_LABELS[presence.status] || '⚫ Desconectado') : '⚫ Desconectado';
      embed.addFields({ name: 'Estado', value: statusLabel, inline: true });
    }

    embed.setFooter({ text: `Solicitado por ${interaction.user.tag}` });
    embed.setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
