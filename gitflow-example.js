#!/usr/bin/env node

/**
 * EXAMPLE 1: Smart Git Workflow Helper
 * Makes git workflows easier with autocomplete
 */

var omelette = require('omelette');
var { execSync } = require('child_process');
var fs = require('fs');
var path = require('path');

var completion = omelette('gitflow <action> <target>');

// Suggest common git workflow actions
completion.on('action', ({reply}) => {
  reply([
    'feature',    // gitflow feature start <name>
    'hotfix',     // gitflow hotfix start <name>
    'release',    // gitflow release start <name>
    'deploy',     // gitflow deploy <env>
    'merge',      // gitflow merge <branch>
    'finish'      // gitflow finish <branch>
  ]);
});

// Context-aware suggestions based on action
completion.on('target', ({before, reply}) => {
  var action = before;
  
  if (action === 'feature' || action === 'hotfix' || action === 'release') {
    // Suggest branch names from remote
    try {
      var branches = execSync('git branch -r', {encoding: 'utf8'})
        .split('\n')
        .filter(b => b.trim() && !b.includes('HEAD'))
        .map(b => b.trim().replace('origin/', ''))
        .slice(0, 10); // Limit to 10 suggestions
      reply(branches.length > 0 ? branches : ['new-feature', 'bugfix', 'update']);
    } catch (e) {
      reply(['new-feature', 'bugfix', 'update']);
    }
  } else if (action === 'deploy') {
    // Suggest deployment environments
    reply(['staging', 'production', 'dev', 'qa']);
  } else if (action === 'merge' || action === 'finish') {
    // Suggest current branches
    try {
      var branches = execSync('git branch', {encoding: 'utf8'})
        .split('\n')
        .filter(b => b.trim() && !b.includes('*'))
        .map(b => b.trim())
        .slice(0, 10);
      reply(branches.length > 0 ? branches : ['main', 'develop']);
    } catch (e) {
      reply(['main', 'develop']);
    }
  } else {
    reply([]);
  }
});

completion.init();

// Actual command execution
if (!process.argv.includes('--completion')) {
  var action = process.argv[2];
  var target = process.argv[3];
  
  if (!action) {
    console.log('Usage: gitflow <action> <target>');
    console.log('Actions: feature, hotfix, release, deploy, merge, finish');
    return;
  }
  
  // Execute the actual git commands
  switch(action) {
    case 'feature':
      if (target) {
        execSync(`git checkout -b feature/${target}`, {stdio: 'inherit'});
        console.log(`✅ Created and switched to feature/${target}`);
      }
      break;
    case 'deploy':
      if (target) {
        console.log(`🚀 Deploying to ${target}...`);
        // Your deployment logic here
      }
      break;
    // Add more cases as needed
    default:
      console.log(`Action "${action}" with target "${target}"`);
  }
}

