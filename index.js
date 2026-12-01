const fs = require('fs');
const config = require('./config.json');

console.log(`🤖 ${config.botName} Starting...`);
console.log(`👑 Owner: ${config.ownerName}`);
console.log(`⚡ Prefix: ${config.prefix}`);
console.log(`📦 Total Commands: ${config.totalCommands}`);

// Commands Load
const commands = [];
try {
  const files = fs.readdirSync('./commands');
  files.forEach(file => {
    if(file.endsWith('.js')){
      commands.push(file);
    }
  });
} catch(e){
  console.log('commands folder not found, create it');
}

console.log(`✅ Loaded ${commands.length} commands`);
console.log(`🚀 ${config.botName} is Online!`);

// Bot Ready
module.exports = { config, commands };
