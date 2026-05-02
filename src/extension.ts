import * as vscode from 'vscode';
import { selectValues } from './commands/selectValues';
import { selectNumbersOnly } from './commands/selectNumbersOnly';
import { filterByUnitType } from './commands/filterByUnitType';
import { pasteWordList } from './commands/pasteWordList';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('cssUnitSelector.selectValues', selectValues),
    vscode.commands.registerCommand('cssUnitSelector.selectNumbersOnly', selectNumbersOnly),
    vscode.commands.registerCommand('cssUnitSelector.filterByUnitType', filterByUnitType),
    vscode.commands.registerCommand('cssUnitSelector.pasteWordList', pasteWordList),
  );
}

export function deactivate(): void {}
