const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Expulsa a un usuario del servidor.')
    .addUserOption(option =>
      option.setName('usuario').setDescription('Usuario a expulsar').setRequired(true))
    .addStringOption(option =>
      option.setName('razon').setDescription('Razón de la expulsión'))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('usuario');
    const reason = interaction.options.getString('razon') || 'Sin razón especificada';

    if (!target) {
      return interaction.reply({ content: '❌ Usuario no encontrado.', ephemeral: true });
    }

    if (!target.kickable) {
      return interaction.reply({
        content: '❌ No puedo expulsar a este usuario. Puede tener un rol superior.',
        ephemeral: true,
      });
    }

    await target.kick(reason);

    const embed = new EmbedBuilder()
      .setColor(0xfee75c)
      .setTitle('👢 Usuario Expulsado')
      .setThumbnail(target.user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: 'Usuario', value: `${target.user.tag} (${target.user.id})`, inline: true },
        { name: 'Moderador', value: `${interaction.user.tag}`, inline: true },
        { name: 'Razón', value: reason },
      )
      .setFooter({ text: `Acción ejecutada por ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
