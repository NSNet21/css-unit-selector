# CSS Unit Selector

Place multi-cursors or selections on CSS numeric values within your selected text — no more manual clicking through each value.

## Commands

All commands operate on the **currently selected text** in the editor. Works in any file type: `.css`, `.scss`, `.jsx`, `.tsx`, `.html`, `.vue`, `.svelte`, inline styles, and more.

| Command | Description |
|---|---|
| **Cursors After Values** | Place a cursor after each value+unit (`10px│`) |
| **Cursors Before Values** | Place a cursor before each value (`│10px`) |
| **Cursors Between Number and Unit** | Place a cursor between number and unit (`10│px`); unitless → after number (`10│`) |
| **Select Values** | Multi-select each full value+unit (`[10px]`) |
| **Select Numbers Only** | Multi-select the number part only (`[10]px`) |
| **Filter by Unit Type** | QuickPick a unit type → select only matching values |
| **Distribute Word List** | Type a space-separated word list → replace each active cursor in order |

## Usage

### Commands 1–6

1. Select a range of text containing CSS values (e.g. `10px 20rem 0.5`)
2. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
3. Run any **CSS Unit Selector** command

### Distribute Word List (Command 7)

1. Use any of the above commands (or other means) to create multiple cursors
2. Run **CSS Unit Selector: Distribute Word List**
3. Type your words separated by spaces in the input box (e.g. `3px 4px 5px`)
4. Each word replaces the corresponding cursor in order — excess words are ignored, excess cursors are removed

## Examples

**Input selection:** `margin: 10px 20rem 0.5;`

| Command | Result |
|---|---|
| Cursors After Values | `margin: 10px│ 20rem│ 0.5│;` |
| Cursors Before Values | `margin: │10px │20rem │0.5;` |
| Cursors Between Number and Unit | `margin: 10│px 20│rem 0.5│;` |
| Select Values | `margin: [10px] [20rem] [0.5];` |
| Select Numbers Only | `margin: [10]px [20]rem [0.5];` |

**Distribute Word List** with 3 cursors + input `3px 4px 5px`:

```
Before: █ █ █   (3 cursors at different positions)
After:  3px 4px 5px
```

## Notes

- **No selection** → shows an error notification
- **Unitless numbers** (`0`, `0.5`, `255`) are included in all commands
- **Filter by Unit Type** populates the QuickPick from units actually found in your selection
- **Distribute Word List** requires 2+ active cursors; unused trailing cursors are removed

## Extension Settings

This extension has no configurable settings.

## Requirements

VS Code `^1.85.0`

## License

MIT
