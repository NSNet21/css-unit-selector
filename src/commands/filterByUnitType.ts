import * as vscode from 'vscode';
import { detectValues, getUniqueUnits, CssMatch } from '../detector';
import { indexToPosition, noSelectionError, noValuesError } from '../utils';

interface MatchEntry {
  match: CssMatch;
  sel: vscode.Selection;
  text: string;
}

export async function filterByUnitType(): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return; }

  const selections = editor.selections.filter(s => !s.isEmpty);
  if (selections.length === 0) { noSelectionError(); return; }

  const allEntries: MatchEntry[] = [];
  for (const sel of selections) {
    const text = editor.document.getText(sel);
    for (const match of detectValues(text)) {
      allEntries.push({ match, sel, text });
    }
  }

  if (allEntries.length === 0) { noValuesError(); return; }

  const units = getUniqueUnits(allEntries.map(e => e.match));
  const items: vscode.QuickPickItem[] = [
    ...units.map(u => ({ label: u })),
    { label: '(unitless)', description: 'numbers without unit' },
  ];

  const picked = await vscode.window.showQuickPick(items, {
    placeHolder: 'Select unit type to filter',
  });
  if (!picked) { return; }

  const isUnitless = picked.label === '(unitless)';
  const newSelections: vscode.Selection[] = [];

  for (const { match: m, sel, text } of allEntries) {
    const include = isUnitless ? m.unit === '' : m.unit === picked.label;
    if (!include) { continue; }
    const start = indexToPosition(text, m.index, sel.start);
    const end = indexToPosition(text, m.index + m.length, sel.start);
    newSelections.push(new vscode.Selection(start, end));
  }

  if (newSelections.length === 0) {
    vscode.window.showErrorMessage(`No values with unit "${picked.label}" found`);
    return;
  }
  editor.selections = newSelections;
}
