import * as vscode from 'vscode';
import { detectValues } from '../detector';
import { indexToPosition, noSelectionError, noValuesError } from '../utils';

export function cursorsAfterValues(): void {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return; }

  const selections = editor.selections.filter(s => !s.isEmpty);
  if (selections.length === 0) { noSelectionError(); return; }

  const newPositions: vscode.Selection[] = [];
  for (const sel of selections) {
    const text = editor.document.getText(sel);
    for (const m of detectValues(text)) {
      const pos = indexToPosition(text, m.index + m.length, sel.start);
      newPositions.push(new vscode.Selection(pos, pos));
    }
  }

  if (newPositions.length === 0) { noValuesError(); return; }
  editor.selections = newPositions;
}
