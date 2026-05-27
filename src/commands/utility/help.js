const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const CATEGORY_EMOJIS = {
  'moderation': '🛡️ Moderación',
  'music': '🎵 Música',
  'utility': '🔧 Utilidad',
};

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Muestra la lista de comandos disponibles.'),

  async execute(interaction) {
    const commands = interaction.client.commands;

    const categories = {};
    for (const [, cmd] of commands) {
      const category = cmd.category || 'general';
      if (!categories[category]) categories[category] = [];
      categories[category].push(cmd);
    }

    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle('📖 Lista de Comandos')
      .setDescription('Aquí tienes todos los comandos disponibles:')
      .setFooter({ text: `${commands.size} comandos en total | Solicitado por ${interaction.user.tag}` })
      .setTimestamp();

    for (const [category, cmds] of Object.entries(categories)) {
      const label = CATEGORY_EMOJIS[category] || `📌 ${category}`;
      const fieldValue = cmds.map(c => `\`/${c.data.name}\` — ${c.data.description}`).join('\n');
      embed.addFields({ name: label, value: fieldValue });
    }

    await interaction.reply({ embeds: [embed] });
  },
};
