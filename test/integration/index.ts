import * as path from 'path';
import * as Mocha from 'mocha';
import * as fs from 'fs';

export function run(): Promise<void> {
  const mocha = new Mocha({ ui: 'bdd', timeout: 10000 });
  const testsRoot = __dirname;

  return new Promise((resolve, reject) => {
    const files = fs.readdirSync(testsRoot).filter(f => f.endsWith('.test.js'));
    files.forEach(f => mocha.addFile(path.join(testsRoot, f)));
    mocha.run(failures => {
      if (failures > 0) { reject(new Error(`${failures} tests failed`)); }
      else { resolve(); }
    });
  });
}
