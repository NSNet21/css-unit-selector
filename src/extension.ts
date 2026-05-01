import * as vscode from 'vscode';
import { cursorsAfterValues } from './commands/cursorsAfterValues';
import { cursorsBeforeValues } from './commands/cursorsBeforeValues';
import { cursorsBetweenNumberAndUnit } from './commands/cursorsBetweenNumberAndUnit';
import { selectValues } from './commands/selectValues';
import { selectNumbersOnly } from './commands/selectNumbersOnly';
import { filterByUnitType } from './commands/filterByUnitType';
import { distributeWordList } from './commands/distributeWordList';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('cssUnitSelector.cursorsAfterValues', cursorsAfterValues),
    vscode.commands.registerCommand('cssUnitSelector.cursorsBeforeValues', cursorsBeforeValues),
    vscode.commands.registerCommand('cssUnitSelector.cursorsBetweenNumberAndUnit', cursorsBetweenNumberAndUnit),
    vscode.commands.registerCommand('cssUnitSelector.selectValues', selectValues),
    vscode.commands.registerCommand('cssUnitSelector.selectNumbersOnly', selectNumbersOnly),
    vscode.commands.registerCommand('cssUnitSelector.filterByUnitType', filterByUnitType),
    vscode.commands.registerCommand('cssUnitSelector.distributeWordList', distributeWordList),
  );
}

export function deactivate(): void {}
