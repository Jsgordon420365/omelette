#!/usr/bin/env node

/**
 * EXAMPLE 4: SSH Server Manager
 * Remember server names and common commands
 */

var omelette = require('omelette');
var fs = require('fs');
var path = require('path');
var os = require('os');

var completion = omelette('sshquick <server> [command]');

// Load servers from config file or suggest common ones
completion.on('server', ({reply}) => {
  var configPath = path.join(os.homedir(), '.sshquick-servers.json');
  var servers = [];
  
  try {
    if (fs.existsSync(configPath)) {
      var config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      servers = config.servers || [];
    }
  } catch (e) {
    // Config file doesn't exist or is invalid
  }
  
  // Fallback to common server names
  if (servers.length === 0) {
    servers = ['web1', 'web2', 'db1', 'staging', 'production'];
  }
  
  reply(servers);
});

// Suggest common server commands
completion.on('command', ({reply}) => {
  reply([
    'status',      // Check server status
    'restart',     // Restart services
    'logs',        // View logs
    'deploy',      // Deploy application
    'backup',      // Run backup
    'update'       // Update packages
  ]);
});

completion.init();

// Execute SSH commands
if (!process.argv.includes('--completion')) {
  var server = process.argv[2];
  var command = process.argv[3];
  
  if (!server) {
    console.log('Usage: sshquick <server> [command]');
    console.log('Example: sshquick web1 status');
    return;
  }
  
  // Load server config
  var configPath = path.join(os.homedir(), '.sshquick-servers.json');
  var serverHost = server;
  
  try {
    if (fs.existsSync(configPath)) {
      var config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      var serverConfig = config.servers.find(s => s.name === server);
      if (serverConfig) {
        serverHost = serverConfig.host || server;
      }
    }
  } catch (e) {
    // Use server name as-is
  }
  
  if (command) {
    console.log(`🔌 Executing "${command}" on ${server} (${serverHost})...`);
    // Execute remote command via SSH
    var { execSync } = require('child_process');
    execSync(`ssh ${serverHost} "${command}"`, {stdio: 'inherit'});
  } else {
    console.log(`🔌 Connecting to ${server} (${serverHost})...`);
    var { execSync } = require('child_process');
    execSync(`ssh ${serverHost}`, {stdio: 'inherit'});
  }
}

// Helper: Create config file
if (process.argv[2] === '--setup') {
  var configPath = path.join(os.homedir(), '.sshquick-servers.json');
  var defaultConfig = {
    servers: [
      { name: 'web1', host: 'user@web1.example.com' },
      { name: 'web2', host: 'user@web2.example.com' },
      { name: 'staging', host: 'user@staging.example.com' },
      { name: 'production', host: 'user@prod.example.com' }
    ]
  };
  
  fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
  console.log(`✅ Created config file at ${configPath}`);
  console.log('Edit it to add your servers!');
}

