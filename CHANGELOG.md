# Changelog

## [UNRELEASED]

## 0.4.0, 2026-12-02

- The active condition simplified to `editor.tabSize !== editor.indentSize`.
- `editor.insertSpaces` is no longer needed to be manually set.
- When Smart Tab is not active, the behavior is now really the same as built-in.

## 0.3.0, 2026-11-27

- Manual `Indent using spaces` now works as expected.
- Added a FAQ section about how to turn off the plugin for a single file.
- Lines with only indentation will also be indented on `Tab` when multiple lines are selected. Only empty lines will be ignored.

## 0.2.0, 2026-11-27

- Fixed `Backspace` so it can delete tab characters on an empty line.
- Smart Tab no longer overrides default configurations.
- Add documentation of how to enable Smart Tab globally or for a specific repository.
- Empty lines will no longer be indented on `Tab` when multiple lines are selected.

## 0.1.0, 2026-11-26

- Initial release: `Tab` and `Shift+Tab` adjust leading indentation and pack it into tabs and spaces.
