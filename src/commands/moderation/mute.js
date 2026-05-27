const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

const DURATION_CHOICES = [
  { name: '60 segundos', value: 60 * 1000 },
  { name: '5 minutos', value: 5 * 60 * 1000 },
  { name: '10 minutos', value: 10 * 60 * 1000 },
  { name: '30 minutos', value: 30 * 60 * 1000 },
  { name: '1 hora', value: 60 * 60 * 1000 },
  { name: '1 día', value: 24 * 60 * 60 * 1000 },
  { name: '1 semana', value: 7 * 24 * 60 * 60 * 1000 },
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Silencia a un usuario temporalmente.')
    .addUserOption(option =>
      option.setName('usuario').setDescription('Usuario a silenciar').setRequired(true))
    .addIntegerOption(option => {
      const opt = option
        .setName('duracion')
        .setDescription('Duración del silencio')
        .setRequired(true);
      for (const choice of DURATION_CHOICES) {
        opt.addChoices(choice);
      }
      return opt;
    })
    .addStringOption(option =>
      option.setName('razon').setDescription('Razón del silencio'))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('usuario');
    const duration = interaction.options.getInteger('duracion');
    const reason = interaction.options.getString('razon') || 'Sin razón especificada';

    if (!target) {
      return interaction.reply({ content: '❌ Usuario no encontrado.', ephemeral: true });
    }

    if (!target.moderatable) {
      return interaction.reply({
        content: '❌ No puedo silenciar a este usuario. Puede tener un rol superior.',
        ephemeral: true,
      });
    }

    await target.timeout(duration, reason);

    const durationLabel = DURATION_CHOICES.find(c => c.value === duration)?.name || `${duration}ms`;

    const embed = new EmbedBuilder()
      .setColor(0xfe9a2e)
      .setTitle('🔇 Usuario Silenciado')
      .setThumbnail(target.user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: 'Usuario', value: `${target.user.tag} (${target.user.id})`, inline: true },
        { name: 'Moderador', value: `${interaction.user.tag}`, inline: true },
        { name: 'Duración', value: durationLabel, inline: true },
        { name: 'Razón', value: reason },
      )
      .setFooter({ text: `Acción ejecutada por ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
