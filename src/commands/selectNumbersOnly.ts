import * as vscode from 'vscode';
import { detectValues } from '../detector';
import { indexToPosition, noSelectionError, noValuesError } from '../utils';

export function selectNumbersOnly(): void {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return; }

  const selections = editor.selections.filter(s => !s.isEmpty);
  if (selections.length === 0) { noSelectionError(); return; }

  const newSelections: vscode.Selection[] = [];
  for (const sel of selections) {
    const text = editor.document.getText(sel);
    for (const m of detectValues(text)) {
      const start = indexToPosition(text, m.index, sel.start);
      const end = indexToPosition(text, m.index + m.number.length, sel.start);
      newSelections.push(new vscode.Selection(start, end));
    }
  }

  if (newSelections.length === 0) { noValuesError(); return; }
  editor.selections = newSelections;
}
