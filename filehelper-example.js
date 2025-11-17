#!/usr/bin/env node

/**
 * EXAMPLE 3: Smart File Operations
 * Quick access to files with intelligent suggestions
 */

var omelette = require('omelette');
var fs = require('fs');
var path = require('path');

var completion = omelette('quick <action> <file>');

// File operations
completion.on('action', ({reply}) => {
  reply([
    'edit',      // quick edit <file>
    'open',      // quick open <file>
    'find',      // quick find <pattern>
    'recent'     // quick recent
  ]);
});

// Suggest files based on action
completion.on('file', ({before, reply}) => {
  var action = before;
  var files = [];
  
  try {
    if (action === 'edit' || action === 'open') {
      // Suggest files in current directory and common locations
      var cwd = process.cwd();
      var dirFiles = fs.readdirSync(cwd)
        .filter(f => {
          try {
            return fs.statSync(path.join(cwd, f)).isFile();
          } catch {
            return false;
          }
        })
        .filter(f => !f.startsWith('.'))
        .slice(0, 20);
      files = dirFiles;
    } else if (action === 'find') {
      // Suggest common file patterns
      files = ['*.js', '*.ts', '*.json', '*.md', '*.txt'];
    }
  } catch (e) {
    files = ['file1.js', 'file2.js'];
  }
  
  reply(files);
});

completion.init();

// Execute file operations
if (!process.argv.includes('--completion')) {
  var action = process.argv[2];
  var file = process.argv[3];
  
  if (!action) {
    console.log('Usage: quick <action> [file]');
    console.log('Actions: edit, open, find, recent');
    return;
  }
  
  switch(action) {
    case 'edit':
      if (file) {
        console.log(`📝 Opening ${file} in editor...`);
        // Open in your default editor
        var { execSync } = require('child_process');
        var editor = process.env.EDITOR || 'subl';
        execSync(`${editor} ${file}`, {stdio: 'inherit'});
      }
      break;
    case 'open':
      if (file) {
        console.log(`🔓 Opening ${file}...`);
        var { execSync } = require('child_process');
        execSync(`open ${file}`, {stdio: 'inherit'});
      }
      break;
    case 'find':
      if (file) {
        console.log(`🔍 Searching for ${file}...`);
        var { execSync } = require('child_process');
        execSync(`find . -name "${file}" -type f`, {stdio: 'inherit'});
      }
      break;
    case 'recent':
      console.log('📋 Recent files:');
      // Show recently modified files
      var { execSync } = require('child_process');
      execSync('ls -lt | head -10', {stdio: 'inherit'});
      break;
  }
}

