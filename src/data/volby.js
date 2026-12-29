// Názvy pro kalkulačku. Ceny jsou zvlášť v cenik.json.
export const sluzby = {
  rovina: { volba: 'Terasu na rovině', nazev: 'Terasa na rovině' },
  svah: { volba: 'Terasu do svahu', nazev: 'Terasa do svahu' },
  balkon: { volba: 'Balkon, lodžie, střecha', nazev: 'Balkon, lodžie nebo střešní terasa' },
  vymena: { volba: 'Vyměnit stará prkna', nazev: 'Výměna starých prken' },
};

export const dreva = {
  modrin: { nazev: 'Modřín', veta: 'Pravé dřevo za dobrou cenu.' },
  wpc: { nazev: 'WPC', veta: 'Dřevoplast. Nenatírá se, jen umyje.' },
  garapa: { nazev: 'Garapa', veta: 'Exotika. Světlá, vhodná i k bazénu.' },
  massaranduba: { nazev: 'Massaranduba', veta: 'Exotika. Tmavě červená, na velký provoz.' },
  bangkirai: { nazev: 'Bangkirai', veta: 'Exotika. Hnědá, sedne k cihle i kameni.' },
};

export const vychozi = { sluzba: 'svah', drevo: 'modrin', plocha: 24 };

/** Balkon má jiné rozmezí plochy než ostatní služby. */
export const plochaProSluzbu = (sluzba) =>
  sluzba === 'balkon' ? { nejmene: 2, vychozi: 6 } : { nejmene: 10, vychozi: 24 };
