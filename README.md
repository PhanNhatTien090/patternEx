# Design Pattern Generator

A VS Code extension that generates boilerplate code and documentation for 7 classic Java Design Patterns with Vietnamese context.

## Features

- **7 Design Patterns**: Factory Method, Abstract Factory, Strategy, State, Decorator, Adapter, Observer
- **Executable Java Code**: Each pattern includes a complete, runnable Main.java with examples
- **Vietnamese Documentation**: Includes theory.txt with pattern descriptions in Vietnamese and ASCII class diagrams
- **Smart Error Handling**: Validates workspace, prevents overwrites, and handles user cancellations gracefully
- **Auto-Open**: Automatically opens the generated Main.java file in the editor
- **Production-Ready**: Full TypeScript implementation with proper error handling

## Installation

1. Clone or download this repository
2. Run `npm install` to install dependencies
3. Press `F5` to open the Extension Development Host

## Usage

1. Open a workspace in VS Code
2. Open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
3. Run `Design Pattern: Generate Design Pattern`
4. Select a pattern from the QuickPick list:
   - Factory Method
   - Abstract Factory
   - Strategy
   - State
   - Decorator
   - Adapter
   - Observer
5. A new folder will be created with:
   - `Main.java`: Executable code demonstrating the pattern
   - `theory.txt`: Pattern documentation with ASCII class diagram

## Patterns Included

### Factory Method
Creates objects without specifying their exact classes.

### Abstract Factory
Provides an interface for creating families of related objects.

### Strategy
Selects an algorithm at runtime based on context.

### State
Manages behavior based on internal state without complex conditionals.

### Decorator
Adds behavior to objects dynamically at runtime.

### Adapter
Connects incompatible interfaces or legacy systems.

### Observer
Notifies multiple observers when state changes occur.

## Error Handling

- **No Workspace**: Shows error if no workspace is open
- **Existing Folder**: Prevents overwriting existing pattern folders
- **User Cancellation**: Gracefully handles Escape key or picker closure

## Building for Production

```bash
npm run compile
npm run esbuild
vsce package
```

## License

MIT
