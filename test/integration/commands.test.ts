import * as assert from 'assert';
import * as vscode from 'vscode';

async function withEditor(
  content: string,
  callback: (editor: vscode.TextEditor) => Promise<void>
): Promise<void> {
  const doc = await vscode.workspace.openTextDocument({ content, language: 'css' });
  const editor = await vscode.window.showTextDocument(doc);
  await callback(editor);
  await vscode.commands.executeCommand('workbench.action.closeActiveEditor');
}

suite('selectValues', () => {
  test('selects full value+unit', async () => {
    await withEditor('padding: 5px 10rem;', async editor => {
      editor.selection = new vscode.Selection(0, 9, 0, 18);
      await vscode.commands.executeCommand('cssUnitSelector.selectValues');
      assert.strictEqual(editor.selections.length, 2);
      assert.strictEqual(editor.document.getText(editor.selections[0]), '5px');
      assert.strictEqual(editor.document.getText(editor.selections[1]), '10rem');
    });
  });
});

suite('selectNumbersOnly', () => {
  test('selects number part only', async () => {
    await withEditor('padding: 5px 10rem;', async editor => {
      editor.selection = new vscode.Selection(0, 9, 0, 18);
      await vscode.commands.executeCommand('cssUnitSelector.selectNumbersOnly');
      assert.strictEqual(editor.selections.length, 2);
      assert.strictEqual(editor.document.getText(editor.selections[0]), '5');
      assert.strictEqual(editor.document.getText(editor.selections[1]), '10');
    });
  });
});

suite('error cases', () => {
  test('shows error when no selection', async () => {
    await withEditor('margin: 10px;', async editor => {
      editor.selection = new vscode.Selection(0, 0, 0, 0);
      await vscode.commands.executeCommand('cssUnitSelector.selectValues');
      assert.strictEqual(editor.selections.length, 1);
    });
  });
});

suite('pasteWordList', () => {
  // InputBox cannot be driven in integration tests — manual verification required
  test('command is registered', async () => {
    const cmds = await vscode.commands.getCommands();
    assert.ok(cmds.includes('cssUnitSelector.pasteWordList'));
  });
});
