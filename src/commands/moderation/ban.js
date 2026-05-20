const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Banea a un usuario del servidor.')
    .addUserOption(option =>
      option.setName('usuario').setDescription('Usuario a banear').setRequired(true))
    .addStringOption(option =>
      option.setName('razon').setDescription('Razón del baneo'))
    .addIntegerOption(option =>
      option.setName('dias').setDescription('Días de mensajes a eliminar (0-7)').setMinValue(0).setMaxValue(7))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('usuario');
    const reason = interaction.options.getString('razon') || 'Sin razón especificada';
    const days = interaction.options.getInteger('dias') || 0;

    if (!target) {
      return interaction.reply({ content: '❌ Usuario no encontrado.', ephemeral: true });
    }

    if (!target.bannable) {
      return interaction.reply({
        content: '❌ No puedo banear a este usuario. Puede tener un rol superior.',
        ephemeral: true,
      });
    }

    await target.ban({ deleteMessageDays: days, reason });

    const embed = new EmbedBuilder()
      .setColor(0xed4245)
      .setTitle('🔨 Usuario Baneado')
      .addFields(
        { name: 'Usuario', value: `${target.user.tag}`, inline: true },
        { name: 'Moderador', value: `${interaction.user.tag}`, inline: true },
        { name: 'Razón', value: reason },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
