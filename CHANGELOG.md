# Change Log

All notable changes to the "design-pattern-gen" extension will be documented in this file.

## [1.0.0] - 2024-04-06

### Added
- Initial release of Design Pattern Generator
- Support for 7 classic Java Design Patterns:
  - Factory Method
  - Abstract Factory
  - Strategy
  - State
  - Decorator
  - Adapter
  - Observer
- Executable Main.java code for each pattern
- Vietnamese documentation with ASCII class diagrams
- Command: `Design Pattern: Generate Design Pattern`
- Error handling for workspace validation and folder conflicts
- Auto-open functionality for generated Main.java files
- Success notification after pattern generation

### Features
- Graceful user cancellation handling
- Prevents accidental overwrite of existing pattern folders
- Displays Vietnamese error messages
- Automatically opens generated code in editor
- Shows success toast on completion

---

## [Unreleased]

### Planned Features
- Support for additional design patterns
- C# and Python code generation
- Customizable template support
- Dark mode diagram rendering
- Interactive pattern selector with descriptions
