#!/usr/bin/env node

var omelette = require('omelette');
var fs = require('fs');
var path = require('path');

// Define your command structure
var completion = omelette('deploy <environment> <service>')

// PRACTICAL EXAMPLE 1: Suggest environments (like staging, production)
completion.on('environment', ({reply}) => { 
  reply(['staging', 'production', 'development']); 
});

// PRACTICAL EXAMPLE 2: Suggest services (could read from a config file!)
completion.on('service', ({reply}) => { 
  // In real life, this might read from a services.json file
  // or list Docker containers, or query your server
  reply(['api', 'frontend', 'database', 'worker']); 
});

completion.init();

// Actual command logic (when someone runs: deploy staging api)
if (!process.argv.includes('--completion')) {
  var environment = process.argv[2];
  var service = process.argv[3];
  
  if (environment && service) {
    console.log(`🚀 Deploying ${service} to ${environment}...`);
    // In real life, this would actually deploy!
  } else {
    console.log('Usage: deploy <environment> <service>');
    console.log('Try: deploy staging api');
    console.log('(Press TAB after typing "deploy " to see suggestions!)');
  }
}