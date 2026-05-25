const plugin = require('@firebase/eslint-plugin-security-rules');
console.log('Plugin keys:', Object.keys(plugin));
if (plugin.configs) console.log('Configs keys:', Object.keys(plugin.configs));
