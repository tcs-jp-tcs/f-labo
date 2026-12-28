/**
 * ドライバーの担当レースエンジニア（無線の相手）。
 * 名前は英語の綴りのまま出す（日本語の読みを確かめられない人がいるため）。
 *
 * season: 2027 … チームが2027年の担当として発表した人だけ
 * season: 2026 … 2027年は未発表。画面にも「2026年の担当」と書く
 * name が無い人は「未定」
 *
 * 出典:
 *  - 2027年 VER: redbullracing.com「new racing structure for 2027」（2026-12-15）
 *  - 2026年の全員: Motorsport.com「Every race engineer in F1 2026」（2026-03-22）
 *  - HAM: Crash.net（2026-06-24、フェラーリが続投を認める）
 *  - RUS: PlanetF1（2026-12-03。最後の2戦は Folio。2027年に変更があるかには「No」と回答）
 *  - ALB: PlanetF1（2026-12-06。Urwin は2026年まで。後任は年明けに発表予定）
 */
export type RaceEngineer = { name?: string; season?: 2026 | 2027 };

export const RACE_ENGINEERS: Record<string, RaceEngineer> = {
  ANT: { name: "Peter Bonnington", season: 2026 },
  RUS: { name: "Marcus Dudley", season: 2026 },
  HAM: { name: "Carlo Santi", season: 2026 },
  LEC: { name: "Bryan Bozzi", season: 2026 },
  VER: { name: "Tom Hart", season: 2027 },
  HAD: { name: "Richard Wood", season: 2026 },
  NOR: { name: "Will Joseph", season: 2026 },
  PIA: { name: "Tom Stallard", season: 2026 },
  LAW: { name: "Alexandre Iliopoulos", season: 2026 },
  LIN: { name: "Pierre Hamelin", season: 2026 },
  GAS: { name: "Josh Peckett", season: 2026 },
  COL: { name: "Stuart Barlow", season: 2026 },
  BEA: { name: "Ronan O'Hare", season: 2026 },
  CAM: {},
  HUL: { name: "Steven Petrik", season: 2026 },
  BOR: { name: "José Manuel López", season: 2026 },
  SAI: { name: "Gaëtan Jego", season: 2026 },
  ALB: {},
  ALO: { name: "Chris Cronin / Andrew Vizard", season: 2026 },
  STR: { name: "Gary Gannon", season: 2026 },
  PER: { name: "Carlo Pasetti", season: 2026 },
  BOT: { name: "John Howard", season: 2026 },
};
