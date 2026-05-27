const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unmute')
    .setDescription('Quita el silencio a un usuario.')
    .addUserOption(option =>
      option.setName('usuario').setDescription('Usuario a quitar el silencio').setRequired(true))
    .addStringOption(option =>
      option.setName('razon').setDescription('Razón para quitar el silencio'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('usuario');
    const reason = interaction.options.getString('razon') || 'Sin razón especificada';

    if (!target) {
      return interaction.reply({ content: '❌ Usuario no encontrado.', ephemeral: true });
    }

    if (!target.isCommunicationDisabled()) {
      return interaction.reply({
        content: '⚠️ Este usuario no está silenciado.',
        ephemeral: true,
      });
    }

    if (!target.moderatable) {
      return interaction.reply({
        content: '❌ No puedo modificar a este usuario. Puede tener un rol superior.',
        ephemeral: true,
      });
    }

    await target.timeout(null, reason);

    const embed = new EmbedBuilder()
      .setColor(0x57f287)
      .setTitle('🔊 Silencio Removido')
      .addFields(
        { name: 'Usuario', value: `${target.user.tag}`, inline: true },
        { name: 'Moderador', value: `${interaction.user.tag}`, inline: true },
        { name: 'Razón', value: reason },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
