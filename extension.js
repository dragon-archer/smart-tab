'use strict';

const vscode = require('vscode');

function isActive(editor) {
  return !!editor && editor.options.tabSize !== editor.options.indentSize;
}

function shiftIndentation(indentation, direction, { indentSize, tabSize, insertSpaces }) {
  let width = 0;
  for (const character of indentation) {
    width += character === '\t' ? tabSize - (width % tabSize) : 1;
  }

  width = Math.max(0, width + direction * indentSize);
  const tabs = '\t'.repeat(Math.floor(width / tabSize));
  if (indentSize === tabSize) {
    return insertSpaces ? ' '.repeat(width) : tabs;
  }
  return tabs + ' '.repeat(width % tabSize);
}

function shouldNormalizeIndentation(editor) {
  if (editor?.selections.length !== 1 || !editor.selection.isEmpty) {
    return false;
  }

  const { line, character } = editor.selection.active;
  const { text, firstNonWhitespaceCharacterIndex } = editor.document.lineAt(line);
  const indentation = text.slice(0, character);
  return character === firstNonWhitespaceCharacterIndex && character < text.length
    && /^[ \t]+$/.test(indentation) && indentation.includes(editor.options.insertSpaces ? '\t' : ' ');
}

function shiftLines(editor, edit, direction) {
  const { document, options } = editor;
  const lines = new Set();

  for (const { start, end } of editor.selections) {
    const lastLine = end.line - Number(end.line > start.line && end.character === 0);
    for (let line = start.line; line <= lastLine; line++) {
      if (start.line === lastLine || document.lineAt(line).text.length !== 0) {
        lines.add(line);
      }
    }
  }

  for (const line of lines) {
    const indentation = /^[ \t]*/.exec(document.lineAt(line).text)[0];
    const shifted = shiftIndentation(indentation, direction, options);
    if (shifted === indentation) {
      continue;
    }

    const start = new vscode.Position(line, 0);
    if (indentation.length === 0) {
      edit.insert(start, shifted);
    } else {
      edit.replace(new vscode.Range(start, new vscode.Position(line, indentation.length)), shifted);
    }
  }
}

function indent() {
  const editor = vscode.window.activeTextEditor;
  if (!isActive(editor) && !shouldNormalizeIndentation(editor)) {
    return vscode.commands.executeCommand('tab');
  }

  const { document, selections } = editor;
  if (selections.some(({ active, isEmpty }) =>
    isEmpty && active.character > document.lineAt(active.line).firstNonWhitespaceCharacterIndex
  )) {
    return vscode.commands.executeCommand('tab');
  }

  return editor.edit(edit => shiftLines(editor, edit, 1));
}

function outdent() {
  const editor = vscode.window.activeTextEditor;
  if (!isActive(editor)) {
    return vscode.commands.executeCommand('outdent');
  }

  return editor.edit(edit => shiftLines(editor, edit, -1));
}

function backspace() {
  const editor = vscode.window.activeTextEditor;
  if (!isActive(editor)) {
    return vscode.commands.executeCommand('deleteLeft');
  }

  const { document, selections } = editor;
  if (!selections.every(({ active, isEmpty }) =>
    isEmpty && document.lineAt(active.line).text[active.character - 1] === '\t'
  )) {
    return vscode.commands.executeCommand('deleteLeft');
  }

  return editor.edit(edit => {
    for (const { active } of selections) {
      edit.delete(new vscode.Range(active.translate(0, -1), active));
    }
  });
}

function activate(context) {
  const updateNormalizationContext = () => vscode.commands.executeCommand(
    'setContext', 'smartTab.normalizeIndentation', shouldNormalizeIndentation(vscode.window.activeTextEditor),
  );
  const updateActiveContext = () => Promise.all([
    vscode.commands.executeCommand('setContext', 'smartTab.active', isActive(vscode.window.activeTextEditor)),
    updateNormalizationContext(),
  ]);

  context.subscriptions.push(
    vscode.commands.registerCommand('smartTab.indent', indent),
    vscode.commands.registerCommand('smartTab.outdent', outdent),
    vscode.commands.registerCommand('smartTab.backspace', backspace),
    vscode.window.onDidChangeActiveTextEditor(updateActiveContext),
    vscode.window.onDidChangeTextEditorOptions(({ textEditor }) => {
      if (textEditor === vscode.window.activeTextEditor) {
        return updateActiveContext();
      }
    }),
    vscode.window.onDidChangeTextEditorSelection(({ textEditor }) => {
      if (textEditor === vscode.window.activeTextEditor) {
        return updateNormalizationContext();
      }
    }),
    vscode.workspace.onDidChangeTextDocument(({ document, contentChanges }) => {
      if (contentChanges.length && document === vscode.window.activeTextEditor?.document) {
        return updateNormalizationContext();
      }
    }),
  );

  return updateActiveContext();
}

module.exports = { activate };
