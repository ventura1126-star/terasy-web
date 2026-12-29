import cenik from '../data/cenik.json' with { type: 'json' };
import { dreva, sluzby } from '../data/volby.js';

const naTisice = (kc) => Math.round(kc / 1000) * 1000;
const pridejProcenta = (kc, procenta) => (kc * (100 + procenta)) / 100;

/** Celkové cenové rozpětí s DPH, zaokrouhlené na tisíce. */
export function rozpeti(sluzba, drevo, plocha) {
  const zaMetr = cenik.drevo_kc_za_m2[drevo] + cenik.priplatek_kc_za_m2[sluzba];
  if (!Number.isFinite(zaMetr)) throw new Error(`Cenu nejde spočítat: ${sluzba}, ${drevo}`);
  const zaklad = Math.max(plocha * zaMetr, cenik.nejmensi_zakazka_kc);
  const sDph = pridejProcenta(zaklad, cenik.dph_procent);
  return {
    od: naTisice(pridejProcenta(sDph, -cenik.rozpeti_dolu_procent)),
    do: naTisice(pridejProcenta(sDph, cenik.rozpeti_nahoru_procent)),
  };
}

/** Cena za m² s DPH pro konkrétní dřevo. */
export function zaMetr(sluzba, drevo) {
  return Math.round(
    pridejProcenta(cenik.drevo_kc_za_m2[drevo] + cenik.priplatek_kc_za_m2[sluzba], cenik.dph_procent),
  );
}

/** Nejnižší cena za m² s DPH u služby, tedy cena „od“. */
export function cenaOd(sluzba) {
  return Math.min(...Object.keys(cenik.drevo_kc_za_m2).map((drevo) => zaMetr(sluzba, drevo)));
}

export const kc = (castka) => `${castka.toLocaleString('cs-CZ')}\u00a0Kč`;

/** Texty výsledku kalkulačky. Stejné pro HTML ze serveru i pro prohlížeč. */
export function vysledek({ sluzba, drevo, plocha }) {
  const nazevDreva = drevo === 'wpc' ? 'WPC' : dreva[drevo].nazev.toLowerCase();
  const souhrn = `${sluzby[sluzba].nazev}, ${nazevDreva}, ${plocha}\u00a0m²`;
  if (sluzba === 'balkon') {
    return {
      souhrn,
      od: 'Cenu napíšeme',
      do: 'podle fotek',
      poznamka: 'Rozhoduje stav hydroizolace, výška prahu a jak nahoru dostaneme materiál. Vyfoťte celou plochu, dveře a odtok.',
    };
  }
  const cena = rozpeti(sluzba, drevo, plocha);
  return {
    souhrn,
    od: `Od ${kc(cena.od)}`,
    do: `do ${kc(cena.do)}`,
    poznamka: 'S materiálem, montáží, dopravou a DPH. Přesnou cenu řekneme po zaměření.',
  };
}

export const cislo = (n) => n.toLocaleString('cs-CZ');
export const rozpetiText = (sluzba, drevo, plocha) => {
  const cena = rozpeti(sluzba, drevo, plocha);
  return `${cislo(cena.od)} až ${kc(cena.do)}`;
};
export const nejmensiZakazkaSDph = Math.round(pridejProcenta(cenik.nejmensi_zakazka_kc, cenik.dph_procent));
/** Pod touto plochou platí u nejlevnější terasy nejmenší zakázka. */
export const plochaNejmensiZakazky = Math.floor(
  cenik.nejmensi_zakazka_kc / Math.min(...Object.values(cenik.drevo_kc_za_m2)),
);
export const dphProcent = cenik.dph_procent;
