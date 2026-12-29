import test from 'node:test';
import assert from 'node:assert/strict';
import { cenaOd, rozpeti, vysledek } from '../src/lib/cena.js';

const pripady = [
  ['svah', 'modrin', 24, 166000, 201000],
  ['rovina', 'modrin', 24, 107000, 130000],
  ['rovina', 'modrin', 10, 64000, 77000],
  ['svah', 'garapa', 40, 351000, 425000],
  ['vymena', 'wpc', 20, 113000, 137000],
  ['svah', 'bangkirai', 60, 536000, 649000],
];

for (const [sluzba, drevo, plocha, od, doKc] of pripady) {
  test(`${sluzba}, ${drevo}, ${plocha} m²`, () => {
    assert.deepEqual(rozpeti(sluzba, drevo, plocha), { od, do: doKc });
  });
}

test('ceny od u služeb odpovídají předloze', () => {
  assert.deepEqual(['rovina', 'svah', 'vymena'].map(cenaOd), [4704, 7280, 5096]);
});

test('balkon se nikdy nepočítá', () => {
  assert.throws(() => rozpeti('balkon', 'modrin', 6));
});

test('výsledek balkonu neobsahuje žádnou částku', () => {
  const v = vysledek({ sluzba: 'balkon', drevo: 'modrin', plocha: 6 });
  assert.equal(`${v.od} ${v.do}`, 'Cenu napíšeme podle fotek');
  assert.doesNotMatch(Object.values(v).join(' '), /Kč/);
});
