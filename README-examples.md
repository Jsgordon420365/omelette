# Practical Omelette Examples

These examples show real-world ways to use Omelette to make CLI tools easier to use.

## Quick Start

1. Make any example executable: `chmod +x <example-file>.js`
2. Add to package.json bin section
3. Run `npm link` to install globally
4. Use with TAB completion!

## Examples Included

### 1. `gitflow-example.js` - Smart Git Workflow Helper
**Problem**: Remembering complex git branch workflows
**Solution**: Simple commands with autocomplete
```bash
gitflow feature [TAB] → suggests branch names
gitflow deploy [TAB] → suggests environments
```

### 2. `dock-example.js` - Docker Container Manager  
**Problem**: Typing long docker commands repeatedly
**Solution**: Short aliases with container name autocomplete
```bash
dock logs [TAB] → suggests running containers
dock exec [TAB] → suggests containers + commands
```

### 3. `filehelper-example.js` - Smart File Operations
**Problem**: Finding and opening files quickly
**Solution**: Quick commands with file suggestions
```bash
quick edit [TAB] → suggests files in current directory
quick recent → shows recently modified files
```

### 4. `sshhelper-example.js` - SSH Server Manager
**Problem**: Remembering server names and SSH commands
**Solution**: Server aliases with autocomplete
```bash
sshquick [TAB] → suggests configured servers
sshquick web1 status → executes command on server
```

## Key Concepts Demonstrated

1. **Dynamic Suggestions**: Reading from files, commands, or APIs
2. **Context-Aware**: Different suggestions based on previous input
3. **Configuration Files**: Storing user-specific data (servers, projects, etc.)
4. **Real Command Execution**: Not just completion, but actual functionality

## How to Create Your Own

1. Define command structure: `omelette('command <arg1> <arg2>')`
2. Add completion handlers: `completion.on('arg1', ({reply}) => {...})`
3. Initialize: `completion.init()`
4. Add execution logic: Handle `process.argv` when not in completion mode

## Advanced Patterns

- **Read from config files**: Store user preferences
- **Query external APIs**: Dynamic suggestions from services
- **Parse command output**: Use `execSync` to get real-time data
- **Context switching**: Different suggestions based on current directory/project
- **Multi-level completion**: Nested commands with multiple parameters

