const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Elimina mensajes del canal.')
    .addIntegerOption(option =>
      option.setName('cantidad').setDescription('Cantidad de mensajes a eliminar (1-100)')
        .setRequired(true).setMinValue(1).setMaxValue(100))
    .addUserOption(option =>
      option.setName('usuario').setDescription('Eliminar mensajes solo de este usuario'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const amount = interaction.options.getInteger('cantidad');
    const targetUser = interaction.options.getUser('usuario');

    await interaction.deferReply({ ephemeral: true });

    let messages = await interaction.channel.messages.fetch({ limit: amount });

    if (targetUser) {
      messages = messages.filter(msg => msg.author.id === targetUser.id);
    }

    const deleted = await interaction.channel.bulkDelete(messages, true);

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle('🧹 Mensajes Eliminados')
      .setDescription(`Se eliminaron **${deleted.size}** mensajes.`)
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
