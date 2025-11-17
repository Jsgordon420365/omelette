# Omelette CLI Autocomplete Examples

A collection of practical examples demonstrating how to use [Omelette](https://www.npmjs.com/package/omelette) to create powerful CLI tools with intelligent tab completion.

## What is Omelette?

Omelette is a Node.js library that adds **shell autocomplete** to your CLI applications. Instead of remembering complex commands and options, users can press `TAB` to see suggestions, making CLI tools much more user-friendly.

### Why Use Omelette?

- **No more memorizing commands**: Press TAB to see available options
- **Context-aware suggestions**: Different suggestions based on what you've typed
- **Dynamic data**: Suggestions can come from files, databases, APIs, or running processes
- **Professional UX**: Makes your CLI tools feel polished and intuitive
- **Works with all shells**: Zsh, Bash, Fish, PowerShell

## Quick Start

### Installation

```bash
npm install
npm link
```

### Enable Autocomplete

After installing, enable autocomplete for each command:

```bash
# For the 'deploy' command
eval "$(deploy --completion)"

# For the 'quick' command  
eval "$(quick --completion)"
```

Add these to your `~/.zshrc` or `~/.bashrc` to make them permanent.

## Included Examples

### 1. Basic Deployment Tool (`index.js`)

A simple example showing how to create a deployment command with autocomplete.

**Usage:**
```bash
deploy [TAB]           # Shows: staging, production, development
deploy staging [TAB]   # Shows: api, frontend, database, worker
deploy staging api     # Executes deployment
```

**Features:**
- Environment suggestions (staging, production, development)
- Service suggestions (api, frontend, database, worker)
- Basic command execution

### 2. Smart File Helper (`filehelper-example.js`)

Quick file operations with intelligent file suggestions.

**Usage:**
```bash
quick [TAB]              # Shows: edit, open, find, recent
quick edit [TAB]         # Shows files in current directory
quick edit index.js      # Opens file in Sublime Text
quick open README.md      # Opens file with system default app
quick find *.js          # Searches for JavaScript files
quick recent              # Shows 10 most recently modified files
```

**Features:**
- Context-aware file suggestions
- Opens files in Sublime Text (configurable via `$EDITOR`)
- File search with pattern matching
- Recent files listing

**Setup:**
```bash
npm link
eval "$(quick --completion)" >> ~/.zshrc
source ~/.zshrc
```

### 3. Git Workflow Helper (`gitflow-example.js`)

Simplifies git workflows with branch name autocomplete.

**Usage:**
```bash
gitflow feature [TAB]    # Shows available branches
gitflow feature new-feat # Creates feature branch
gitflow deploy [TAB]     # Shows: staging, production, dev, qa
```

**Features:**
- Dynamic branch name suggestions from git
- Environment suggestions for deployment
- Automatic branch creation

### 4. Docker Container Manager (`dock-example.js`)

Quick Docker operations with running container autocomplete.

**Usage:**
```bash
dock [TAB]              # Shows: ps, logs, exec, stop, start, restart, rm, inspect
dock logs [TAB]         # Shows running container names
dock exec [TAB]         # Shows containers + common commands
dock logs mycontainer   # Shows logs for container
```

**Features:**
- Real-time container name suggestions
- Short aliases for common Docker commands
- Context-aware suggestions based on command

### 5. SSH Server Manager (`sshhelper-example.js`)

Remember server names and execute commands with autocomplete.

**Usage:**
```bash
sshquick [TAB]                    # Shows configured servers
sshquick web1                     # Connects to web1 server
sshquick web1 status              # Executes command on server
sshquick --setup                  # Creates config file
```

**Features:**
- Server aliases from config file (`~/.sshquick-servers.json`)
- Common command suggestions
- SSH connection and remote command execution

**Setup:**
1. Run `sshquick --setup` to create config file
2. Edit `~/.sshquick-servers.json` with your servers:
```json
{
  "servers": [
    { "name": "web1", "host": "user@web1.example.com" },
    { "name": "staging", "host": "user@staging.example.com" }
  ]
}
```

## How Omelette Works

### Basic Structure

```javascript
var omelette = require('omelette');

// Define command structure
var completion = omelette('command <arg1> <arg2>');

// Add completion handlers
completion.on('arg1', ({reply}) => {
  reply(['option1', 'option2', 'option3']);
});

completion.on('arg2', ({before, reply}) => {
  // 'before' contains the previous argument
  var arg1 = before;
  // Context-aware suggestions based on arg1
  reply(['contextual', 'suggestions']);
});

// Initialize (handles --completion flag automatically)
completion.init();

// Your actual command logic
if (!process.argv.includes('--completion')) {
  // Execute your command
}
```

### Key Concepts

1. **Command Structure**: Define your command pattern with placeholders
   - `<arg>` - Required argument
   - `[arg]` - Optional argument

2. **Completion Handlers**: Provide suggestions for each argument
   - `completion.on('arg', ({reply}) => {...})`
   - Use `before` to access previous arguments for context

3. **Dynamic Suggestions**: Suggestions can come from:
   - Static arrays: `reply(['option1', 'option2'])`
   - File system: `fs.readdirSync('.')`
   - Command output: `execSync('git branch')`
   - APIs or databases
   - Configuration files

4. **Initialization**: `completion.init()` automatically:
   - Handles `--completion` flag for shell setup
   - Generates completion scripts
   - Returns completion data when needed

## Real-World Use Cases

### Microsoft 365 CLI
Microsoft 365 CLI uses Omelette! Enable it with:
```bash
m365 cli completion sh setup
```

### Common Patterns

1. **Project Management**: Suggest projects, environments, services
2. **File Operations**: Suggest files based on context
3. **Database Tools**: Suggest tables, databases, queries
4. **Server Management**: Suggest servers, commands, environments
5. **API Testing**: Suggest endpoints, methods, parameters
6. **Git Workflows**: Suggest branches, tags, remotes

## Advanced Features

### Context-Aware Suggestions

```javascript
completion.on('service', ({before, reply}) => {
  var environment = before; // Previous argument
  if (environment === 'production') {
    reply(['api', 'frontend']); // Limited services in prod
  } else {
    reply(['api', 'frontend', 'database', 'worker']); // All services
  }
});
```

### Reading from Files

```javascript
completion.on('server', ({reply}) => {
  var config = JSON.parse(fs.readFileSync('~/.servers.json'));
  reply(config.servers.map(s => s.name));
});
```

### Real-Time Data

```javascript
completion.on('container', ({reply}) => {
  var containers = execSync('docker ps --format "{{.Names}}"')
    .toString()
    .split('\n')
    .filter(c => c.trim());
  reply(containers);
});
```

## Making Your Own CLI Tool

### Step 1: Create Your Script

```javascript
#!/usr/bin/env node
var omelette = require('omelette');
var completion = omelette('mycommand <arg>');
// ... add completion handlers
completion.init();
// ... add command logic
```

### Step 2: Add to package.json

```json
{
  "bin": {
    "mycommand": "./mycommand.js"
  }
}
```

### Step 3: Install Globally

```bash
npm link
```

### Step 4: Enable Autocomplete

```bash
eval "$(mycommand --completion)" >> ~/.zshrc
source ~/.zshrc
```

## Project Structure

```
omelette-test/
├── README.md                 # This file
├── package.json              # NPM configuration
├── index.js                  # Basic deployment example
├── filehelper-example.js     # File operations helper
├── gitflow-example.js        # Git workflow helper
├── dock-example.js           # Docker container manager
├── sshhelper-example.js      # SSH server manager
├── README-examples.md        # Detailed examples guide
└── examples.md              # Quick reference
```

## Dependencies

- **omelette**: ^0.4.0 - Shell autocomplete library

## Requirements

- Node.js (v12 or higher)
- npm or yarn
- Zsh, Bash, Fish, or PowerShell

## Contributing

Feel free to add more examples or improve existing ones! This is a learning project demonstrating practical uses of Omelette.

## Resources

- [Omelette on npm](https://www.npmjs.com/package/omelette)
- [Omelette GitHub](https://github.com/f/omelette)
- [Microsoft 365 CLI](https://pnp.github.io/cli-microsoft365/) - Real-world example using Omelette

## License

MIT

## Author

Created as a practical guide to using Omelette for CLI autocomplete.

