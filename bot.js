const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`Bot connecté en tant que ${client.user.tag}`);
});

client.on('guildMemberAdd', (member) => {
  const channel = member.guild.channels.cache.get('1473185628425556143');
  if (channel) {
    channel.send(`${member} coucou cv boss ? `);
  }
});
client.login('MTUwMTMyODQwODM2ODM4MjEzMg.GVLreh.-TDzuqdl1oKZcmpid5KHB9C-hcuFEiiuAgw8ho');