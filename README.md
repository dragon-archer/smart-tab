# Smart Tab

When the current editor's `tabSize` and `indentSize` differ, `Tab` and
`Shift+Tab` add or remove `indentSize` columns of leading indentation on each
selected line. Each full `tabSize` columns is stored as a tab,
followed by spaces for the remaining columns. With an indent size of 2 and a tab
size of 8, four presses of `Tab` produce one tab character. `Shift+Tab` reduces
it to six spaces. `Backspace` immediately after a tab deletes the whole tab
character. Other `Backspace` operations use VS Code's default behavior.

## Usage

You can install the latest version of the extension via
the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=dragon-archer.smart-tab).

Alternatively, open Visual Studio code, press `Ctrl+P` or `Cmd+P` and
type `ext install dragon-archer.smart-tab`.

Also, you may build the extension directly from source code
on [GitHub](https://github.com/dragon-archer/smart-tab).

### Settings

Smart Tab leaves VS Code's editor settings unchanged. When the current editor's
indentation widths match, `Tab`, `Shift+Tab`, and `Backspace` keep their built-in
behavior.

For GNU Code Style, add these settings to **User Settings (JSON)** to apply them
globally, or to a repository's `.vscode/settings.json` to apply them only there:

```json
{
	"editor.indentSize": 2,
	"editor.tabSize": 8,
	"editor.detectIndentation": false
}
```

`editor.detectIndentation: false` is needed because VS Code's automatic
indentation detection sets both widths to the same value.

### FAQ

#### How to turn off the plugin for a single file?

Click the indentation indicator in the status bar, choose **Indent Using Tabs**
or **Indent Using Spaces**, and select a width. VS Code sets both widths to that
value for the current file, so the built-in shortcuts take over.

## License

MIT
