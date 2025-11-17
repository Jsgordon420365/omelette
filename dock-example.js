#!/usr/bin/env node

/**
 * EXAMPLE 2: Docker Container Manager
 * Quick access to Docker containers with autocomplete
 */

var omelette = require('omelette');
var { execSync } = require('child_process');

var completion = omelette('dock <command> <container>');

// Suggest Docker commands
completion.on('command', ({reply}) => {
  reply([
    'ps',        // dock ps
    'logs',      // dock logs <container>
    'exec',      // dock exec <container> <cmd>
    'stop',      // dock stop <container>
    'start',     // dock start <container>
    'restart',   // dock restart <container>
    'rm',        // dock rm <container>
    'inspect'    // dock inspect <container>
  ]);
});

// Suggest running containers dynamically
completion.on('container', ({before, reply}) => {
  var command = before;
  
  // For commands that need container names, fetch from Docker
  if (['logs', 'exec', 'stop', 'start', 'restart', 'rm', 'inspect'].includes(command)) {
    try {
      var containers = execSync('docker ps --format "{{.Names}}"', {encoding: 'utf8'})
        .split('\n')
        .filter(c => c.trim())
        .slice(0, 20);
      reply(containers.length > 0 ? containers : ['container1', 'container2']);
    } catch (e) {
      // Docker not running or not installed
      reply(['container1', 'container2']);
    }
  } else {
    reply([]);
  }
});

completion.init();

// Execute Docker commands
if (!process.argv.includes('--completion')) {
  var command = process.argv[2];
  var container = process.argv[3];
  
  if (!command) {
    console.log('Usage: dock <command> [container]');
    console.log('Commands: ps, logs, exec, stop, start, restart, rm, inspect');
    return;
  }
  
  // Map to actual docker commands
  var dockerCmd = '';
  switch(command) {
    case 'ps':
      dockerCmd = 'docker ps';
      break;
    case 'logs':
      if (container) dockerCmd = `docker logs -f ${container}`;
      break;
    case 'exec':
      if (container) dockerCmd = `docker exec -it ${container} /bin/bash`;
      break;
    case 'stop':
      if (container) dockerCmd = `docker stop ${container}`;
      break;
    case 'start':
      if (container) dockerCmd = `docker start ${container}`;
      break;
    case 'restart':
      if (container) dockerCmd = `docker restart ${container}`;
      break;
    case 'rm':
      if (container) dockerCmd = `docker rm ${container}`;
      break;
    case 'inspect':
      if (container) dockerCmd = `docker inspect ${container}`;
      break;
  }
  
  if (dockerCmd) {
    try {
      execSync(dockerCmd, {stdio: 'inherit'});
    } catch (e) {
      console.error('Error:', e.message);
    }
  } else {
    console.log(`Missing container name for command: ${command}`);
  }
}

