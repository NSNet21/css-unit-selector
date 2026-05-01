import * as vscode from 'vscode';

export function indexToPosition(
  text: string,
  index: number,
  base: vscode.Position
): vscode.Position {
  const before = text.slice(0, index);
  const lines = before.split('\n');
  const lineOffset = lines.length - 1;
  const lastLineLen = lines[lines.length - 1].length;
  if (lineOffset === 0) {
    return new vscode.Position(base.line, base.character + lastLineLen);
  }
  return new vscode.Position(base.line + lineOffset, lastLineLen);
}

export function noSelectionError(): void {
  vscode.window.showErrorMessage('Please select a CSS value pattern first');
}

export function noValuesError(): void {
  vscode.window.showErrorMessage('No CSS values found in selection');
}
