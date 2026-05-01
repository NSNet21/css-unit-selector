import * as vscode from 'vscode';

export async function distributeWordList(): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return; }

  if (editor.selections.length < 2) {
    vscode.window.showErrorMessage('Please create multiple cursors first');
    return;
  }

  const input = await vscode.window.showInputBox({
    placeHolder: '3px 4px 5px',
    prompt: 'Words distributed to each cursor in order — excess words ignored, excess cursors removed',
  });
  if (input === undefined) { return; }

  const words = input.trim().split(/\s+/).filter(w => w.length > 0);
  if (words.length === 0) { return; }

  const sorted = [...editor.selections].sort((a, b) => a.start.compareTo(b.start));
  const toReplace = sorted.slice(0, words.length);

  // Set selections to only the cursors we'll replace — unused cursors are dropped here
  editor.selections = toReplace;

  await editor.edit(editBuilder => {
    toReplace.forEach((sel, i) => editBuilder.replace(sel, words[i]));
  });
}
