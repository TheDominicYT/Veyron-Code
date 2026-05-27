const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) {
      console.error(`Comando ${interaction.commandName} no encontrado.`);
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`Error ejecutando ${interaction.commandName}:`, error);

      const embed = new EmbedBuilder()
        .setColor(0xed4245)
        .setTitle('❌ Error')
        .setDescription('Ocurrió un error inesperado al ejecutar este comando.')
        .setFooter({ text: 'Si el problema persiste, contacta a un administrador.' })
        .setTimestamp();

      const reply = { embeds: [embed], ephemeral: true };

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply).catch(() => {});
      } else {
        await interaction.reply(reply).catch(() => {});
      }
    }
  },
};
