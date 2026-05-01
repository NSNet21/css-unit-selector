import * as assert from 'assert';
import { detectValues, getUniqueUnits } from '../../src/detector';

describe('detectValues', () => {
  it('detects a px value', () => {
    const [m] = detectValues('10px');
    assert.strictEqual(m.number, '10');
    assert.strictEqual(m.unit, 'px');
    assert.strictEqual(m.index, 0);
    assert.strictEqual(m.length, 4);
  });

  it('detects multiple values', () => {
    const ms = detectValues('10px 20rem 0.5');
    assert.strictEqual(ms.length, 3);
    assert.strictEqual(ms[0].unit, 'px');
    assert.strictEqual(ms[1].unit, 'rem');
    assert.strictEqual(ms[2].unit, '');
  });

  it('detects negative value', () => {
    const [m] = detectValues('-10px');
    assert.strictEqual(m.number, '-10');
    assert.strictEqual(m.unit, 'px');
  });

  it('detects decimal starting with zero', () => {
    const [m] = detectValues('0.5rem');
    assert.strictEqual(m.number, '0.5');
    assert.strictEqual(m.unit, 'rem');
  });

  it('detects decimal starting with dot', () => {
    const [m] = detectValues('.25');
    assert.strictEqual(m.number, '.25');
    assert.strictEqual(m.unit, '');
  });

  it('detects unitless zero', () => {
    const [m] = detectValues('0');
    assert.strictEqual(m.number, '0');
    assert.strictEqual(m.unit, '');
  });

  it('detects percent', () => {
    const [m] = detectValues('50%');
    assert.strictEqual(m.unit, '%');
  });

  it('returns correct index positions', () => {
    const text = 'margin: 10px 20px';
    const ms = detectValues(text);
    assert.strictEqual(ms.length, 2);
    assert.strictEqual(ms[0].index, 8);
    assert.strictEqual(ms[1].index, 13);
  });

  it('returns empty for text with no numbers', () => {
    assert.strictEqual(detectValues('margin: auto').length, 0);
  });

  it('detects all common units', () => {
    const text = '1rem 2em 3vh 4vw 5fr 6deg 7s 8ms';
    const ms = detectValues(text);
    assert.deepStrictEqual(ms.map(m => m.unit), ['rem','em','vh','vw','fr','deg','s','ms']);
  });
});

describe('getUniqueUnits', () => {
  it('returns unique units only, excludes unitless', () => {
    const ms = detectValues('10px 20px 5rem 0.5');
    assert.deepStrictEqual(getUniqueUnits(ms).sort(), ['px','rem'].sort());
  });

  it('returns empty array when all unitless', () => {
    assert.deepStrictEqual(getUniqueUnits(detectValues('1 2 3')), []);
  });
});
