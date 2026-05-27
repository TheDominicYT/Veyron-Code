const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('Muestra el avatar de un usuario.')
    .addUserOption(option =>
      option.setName('usuario').setDescription('Usuario del que ver el avatar')),

  async execute(interaction) {
    const user = interaction.options.getUser('usuario') || interaction.user;

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle(`Avatar de ${user.tag}`)
      .setImage(user.displayAvatarURL({ dynamic: true, size: 1024 }))
      .setDescription(
        `[PNG](${user.displayAvatarURL({ extension: 'png', size: 1024 })}) | ` +
        `[JPG](${user.displayAvatarURL({ extension: 'jpg', size: 1024 })}) | ` +
        `[WEBP](${user.displayAvatarURL({ extension: 'webp', size: 1024 })})`
      )
      .setFooter({ text: `Solicitado por ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
