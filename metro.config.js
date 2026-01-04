// metro.config.js at your project root
const { getDefaultConfig } = require('@expo/metro-config');
const config = getDefaultConfig(__dirname);

// 1. Allow Metro to resolve .cjs files used by Firebase  
config.resolver.sourceExts.push('cjs');                        // Firebase ships some code in CommonJS:contentReference[oaicite:2]{index=2}  
// 2. Disable strict package exports so Auth can register  
config.resolver.unstable_enablePackageExports = false;          // Bypasses Node export maps enforcement in Metro:contentReference[oaicite:3]{index=3}  

module.exports = config;
