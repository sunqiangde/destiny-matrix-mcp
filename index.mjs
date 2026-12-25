#!/usr/bin/env node
/**
 * destiny-matrix-mcp — Deterministic 22-Arcana Destiny Matrix MCP Server
 * Zero external dependencies. Standard JSON-RPC 2.0 over stdio (MCP 2024-11-05).
 * Web calculators & visual charts: https://www.humandestinymatrix.com/
 */

import readline from 'node:readline';

const ARCANA_NAMES = {
  1: 'The Magician', 2: 'The High Priestess', 3: 'The Empress', 4: 'The Emperor',
  5: 'The Hierophant', 6: 'The Lovers', 7: 'The Chariot', 8: 'Strength',
  9: 'The Hermit', 10: 'Wheel of Fortune', 11: 'Justice', 12: 'The Hanged Man',
  13: 'Death (Transformation)', 14: 'Temperance', 15: 'The Devil', 16: 'The Tower',
  17: 'The Star', 18: 'The Moon', 19: 'The Sun', 20: 'Judgement',
  21: 'The World', 22: 'The Fool',
};

const CLASSIC_KARMIC_TAILS = {
  '18-9-9': { name: 'The Wizard / Solitary Sage', url: 'https://www.humandestinymatrix.com/karmic-tail-18-9-9' },
  '15-20-5': { name: 'The Rebel / Family Outcast', url: 'https://www.humandestinymatrix.com/karmic-tail-15-20-5' },
  '6-17-11': { name: 'The Neglected Talent', url: 'https://www.humandestinymatrix.com/karmic-tail-6-17-11' },
  '12-19-7': { name: 'The Warrior / Restless Achiever', url: 'https://www.humandestinymatrix.com/karmic-tail-12-19-7' },
  '9-15-6': { name: 'World of Passions & Fairytales', url: 'https://www.humandestinymatrix.com/karmic-tail-9-15-6' },
  '18-6-6': { name: 'Love Magic / Illusion of Approval', url: 'https://www.humandestinymatrix.com/karmic-tail-18-6-6' },
  '6-5-17': { name: 'Pride & Unfulfilled Promise', url: 'https://www.humandestinymatrix.com/karmic-tail-6-5-17' },
  '21-4-10': { name: 'The Oppressed Soul', url: 'https://www.humandestinymatrix.com/karmic-tail-21-4-10' },
  '15-5-8': { name: 'Betrayal & Family Passions', url: 'https://www.humandestinymatrix.com/karmic-tail-15-5-8' },
  '18-3-12': { name: 'Physical Suffering & Over-Sacrifice', url: 'https://www.humandestinymatrix.com/karmic-tail-18-3-12' },
  '9-12-3': { name: 'The Lonely Woman / Guarded Heart', url: 'https://www.humandestinymatrix.com/karmic-tail-9-12-3' },
  '3-22-19': { name: 'The Unborn Child / Joy of Living', url: 'https://www.humandestinymatrix.com/karmic-tail-3-22-19' },
  '21-10-16': { name: 'Spiritual Priest / Sudden Awakening', url: 'https://www.humandestinymatrix.com/karmic-tail-21-10-16' },
  '6-8-20': { name: 'Disappointment of the Lineage', url: 'https://www.humandestinymatrix.com/karmic-tail-6-8-20' },
  '3-7-22': { name: 'The Prisoner / Unfree Soul', url: 'https://www.humandestinymatrix.com/karmic-tail-3-7-22' },
  '9-9-18': { name: 'Magical Knowledge / Deep Seeker', url: 'https://www.humandestinymatrix.com/karmic-tail-9-9-18' },
  '12-16-4': { name: 'The Emperor / Fallen Authority', url: 'https://www.humandestinymatrix.com/karmic-tail-12-16-4' },
  '21-7-13': { name: 'Destruction & Mass Change', url: 'https://www.humandestinymatrix.com/karmic-tail-21-7-13' },
  '6-14-8': { name: 'The Dictator / Imbalanced Scales', url: 'https://www.humandestinymatrix.com/karmic-tail-6-14-8' },
  '18-6-15': { name: 'Dark Mage / Shadow Magnetism', url: 'https://www.humandestinymatrix.com/karmic-tail-18-6-15' },
  '3-13-10': { name: 'Fear of Change / Resilience', url: 'https://www.humandestinymatrix.com/karmic-tail-3-13-10' },
  '9-3-21': { name: 'The Overseer / Guarded Abundance', url: 'https://www.humandestinymatrix.com/karmic-tail-9-3-21' },
  '15-8-11': { name: 'Physical Aggression & Raw Force', url: 'https://www.humandestinymatrix.com/karmic-tail-15-8-11' },
  '18-9-18': { name: 'Moon Mirror / Deep Intuition', url: 'https://www.humandestinymatrix.com/karmic-tail-18-9-18' },
  '21-10-7': { name: 'The Voyager / Unfinished Journey', url: 'https://www.humandestinymatrix.com/karmic-tail-21-10-7' },
  '6-20-14': { name: 'The Sacrificed Soul / Family Harmony', url: 'https://www.humandestinymatrix.com/karmic-tail-6-20-14' },
};

function sumDigits(n) {
  return String(Math.abs(Number(n))).split('').reduce((a, b) => a + Number(b), 0);
}

function reduce22(n) {
  let v = Number(n);
  while (v > 22) v = sumDigits(v);
  return v === 0 ? 22 : v;
}

function parseDate(dateStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || '').trim());
  if (!m) throw new Error('Invalid date format. Expected YYYY-MM-DD (e.g. 1997-07-21).');
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
}

function computeMatrix(dateStr, forecastYear = 2027) {
  const { year, month, day } = parseDate(dateStr);
  const A = reduce22(day);
  const B = reduce22(month);
  const C = reduce22(sumDigits(year));
  const D = reduce22(A + B + C);
  const E = reduce22(A + B + C + D);
  const F = reduce22(A + B);
  const G = reduce22(B + C);
  const H = reduce22(C + D);
  const I = reduce22(D + A);
  const moneyLine = reduce22(C + E);
  const loveLine = reduce22(D + E);
  const middleKarmic = reduce22(D + loveLine);
  const karmicCode = `${D}-${middleKarmic}-${loveLine}`;
  const karmicRev = `${loveLine}-${middleKarmic}-${D}`;
  const matchedTail = CLASSIC_KARMIC_TAILS[karmicCode] || CLASSIC_KARMIC_TAILS[karmicRev] || null;
  const yearSum = sumDigits(forecastYear);
  const yearlyArcana = reduce22(month + day + yearSum);

  return {
    birthDate: dateStr,
    nodes: {
      portrait_A: { arcana: A, name: ARCANA_NAMES[A] },
      talent_B: { arcana: B, name: ARCANA_NAMES[B] },
      material_C: { arcana: C, name: ARCANA_NAMES[C] },
      karmicAnchor_D: { arcana: D, name: ARCANA_NAMES[D] },
      comfortZone_E: { arcana: E, name: ARCANA_NAMES[E] },
      ancestralSquare: { F, G, H, I },
      moneyLineKey: { arcana: moneyLine, name: ARCANA_NAMES[moneyLine] },
      loveLineKey: { arcana: loveLine, name: ARCANA_NAMES[loveLine] },
    },
    karmicTail: {
      code: karmicCode,
      classicMatch: matchedTail,
    },
    yearlyForecast: {
      year: forecastYear,
      universalYearArcana: reduce22(yearSum),
      personalArcana: yearlyArcana,
      name: ARCANA_NAMES[yearlyArcana],
    },
    visualChartUrl: `https://www.humandestinymatrix.com/destiny-matrix-calculator?dob=${dateStr}`,
  };
}

function computeCompatibility(date1, date2, forecastYear = 2027) {
  const p1 = computeMatrix(date1, forecastYear);
  const p2 = computeMatrix(date2, forecastYear);
  const A = reduce22(p1.nodes.portrait_A.arcana + p2.nodes.portrait_A.arcana);
  const B = reduce22(p1.nodes.talent_B.arcana + p2.nodes.talent_B.arcana);
  const C = reduce22(p1.nodes.material_C.arcana + p2.nodes.material_C.arcana);
  const D = reduce22(p1.nodes.karmicAnchor_D.arcana + p2.nodes.karmicAnchor_D.arcana);
  const E = reduce22(p1.nodes.comfortZone_E.arcana + p2.nodes.comfortZone_E.arcana);
  const sharedMoney = reduce22(C + E);
  const sharedLove = reduce22(D + E);
  const sharedYear = reduce22(p1.yearlyForecast.personalArcana + p2.yearlyForecast.personalArcana);

  return {
    person1: date1,
    person2: date2,
    coupleMatrix: {
      whyYouMet_A: { arcana: A, name: ARCANA_NAMES[A] },
      sharedGift_B: { arcana: B, name: ARCANA_NAMES[B] },
      sharedMaterial_C: { arcana: C, name: ARCANA_NAMES[C] },
      growthTest_D: { arcana: D, name: ARCANA_NAMES[D] },
      coupleComfortZone_E: { arcana: E, name: ARCANA_NAMES[E] },
      sharedMoneySynergy: { arcana: sharedMoney, name: ARCANA_NAMES[sharedMoney] },
      emotionalHarmony: { arcana: sharedLove, name: ARCANA_NAMES[sharedLove] },
      jointYearlyArcana: { year: forecastYear, arcana: sharedYear, name: ARCANA_NAMES[sharedYear] },
    },
    visualChartUrl: `https://www.humandestinymatrix.com/destiny-matrix-compatibility?p1=${date1}&p2=${date2}`,
  };
}

const TOOLS = [
  {
    name: 'calculate_yearly_arcana',
    description: 'Calculate a person’s deterministic Yearly Arcana (Tarot Year Card, 1-22) for 2027 or any forecast year.',
    inputSchema: {
      type: 'object',
      properties: {
        month: { type: 'integer', minimum: 1, maximum: 12, description: 'Birth month (1-12)' },
        day: { type: 'integer', minimum: 1, maximum: 31, description: 'Birth day (1-31)' },
        year: { type: 'integer', default: 2027, description: 'Forecast year (default 2027)' },
      },
      required: ['month', 'day'],
    },
  },
  {
    name: 'calculate_destiny_matrix',
    description: 'Compute a complete 22-Arcana Destiny Matrix octagram, Comfort Zone, Money Line, Love Line, Karmic Tail, and 2027 Yearly Arcana from a YYYY-MM-DD birth date.',
    inputSchema: {
      type: 'object',
      properties: {
        birthDate: { type: 'string', description: 'Birth date in YYYY-MM-DD format' },
        forecastYear: { type: 'integer', default: 2027, description: 'Forecast year (default 2027)' },
      },
      required: ['birthDate'],
    },
  },
  {
    name: 'calculate_compatibility',
    description: 'Compute a couple Destiny Matrix Compatibility chart from two YYYY-MM-DD birth dates.',
    inputSchema: {
      type: 'object',
      properties: {
        birthDate1: { type: 'string', description: 'Person 1 birth date (YYYY-MM-DD)' },
        birthDate2: { type: 'string', description: 'Person 2 birth date (YYYY-MM-DD)' },
        forecastYear: { type: 'integer', default: 2027, description: 'Forecast year (default 2027)' },
      },
      required: ['birthDate1', 'birthDate2'],
    },
  },
];

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try {
    req = JSON.parse(line);
  } catch {
    return;
  }
  const { id, method, params } = req;

  if (method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'destiny-matrix-mcp', version: '1.0.0' },
      },
    });
    return;
  }

  if (method === 'notifications/initialized') return;

  if (method === 'tools/list') {
    send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    return;
  }

  if (method === 'tools/call') {
    try {
      const name = params?.name;
      const args = params?.arguments || {};
      let data;
      if (name === 'calculate_yearly_arcana') {
        const m = Number(args.month);
        const d = Number(args.day);
        const y = Number(args.year || 2027);
        const ySum = sumDigits(y);
        const raw = m + d + ySum;
        const arcana = reduce22(raw);
        data = {
          formula: `${m} + ${d} + ${ySum} = ${raw} -> ${arcana}`,
          year: y,
          arcana,
          name: ARCANA_NAMES[arcana],
          visualCardUrl: `https://www.humandestinymatrix.com/?m=${m}&d=${d}&y=${y}`,
        };
      } else if (name === 'calculate_destiny_matrix') {
        data = computeMatrix(args.birthDate, Number(args.forecastYear || 2027));
      } else if (name === 'calculate_compatibility') {
        data = computeCompatibility(args.birthDate1, args.birthDate2, Number(args.forecastYear || 2027));
      } else {
        throw new Error(`Unknown tool: ${name}`);
      }
      send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] },
      });
    } catch (err) {
      send({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: String(err.message || err) }] },
      });
    }
    return;
  }

  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
});
