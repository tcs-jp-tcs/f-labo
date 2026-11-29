# 2026 Rd.22 カタールGP 決勝 データまとめ

- 取得日時: 2026-11-30 02:34 JST（OpenF1 / FIA 書類）
- セッション: session_key 11428 / 2026 / Lusail / Race / 2026-11-29T16:00:00+00:00（指定の None は 0 件 だったので探し直した）

## 取れたデータ / 取れなかったデータ

| 項目 | 状態 | 詳細 |
|---|---|---|
| drivers | 取得 | 22 行 |
| starting_grid | 未取得 | OpenF1 が 0 件を返した（未公開 or データなし） |
| session_result | 取得 | 22 行 |
| result | 取得 | 22 行 |
| fia_docs | 取得 | 45 件（決勝関係 5 件） / 決勝結果書類: まだ出ていない |
| fia_final | 未取得 | 未確定（FIA_FINAL 未記入。FIA の Final Race Classification を確認して書く） |
| laps | 取得 | 1135 行 |
| position_raw | 取得 | 686 行 |
| lap0 | 取得 | 22 台 / 出所: position（スタート 2026-11-29T16:03:33.495000+00:00 直前の最後の値） / FIA Final Starting Grid（Doc 44）と照合: 全車一致 / Provisional Starting Grid（Doc 39）と照合: 全車一致 |
| positions | 取得 | 1161 行（0周目含む） ※順位重複あり: 周 [11] |
| intervals | 取得 | 27816 行 |
| pits | 取得 | 41 行 |
| stints | 取得 | 63 行 |
| race_control | 取得 | 131 行 |
| penalties | 取得 | 8 行（race_control から抽出） |
| neutralisations | 取得 | 2 件 |
| weather | 取得 | 144 行 |
| lapchart_data | 取得 | 22 台 × 57 周 / SC窓 [[9.727, 10.059, 'VSC']] |

## 最終結果（OpenF1・FIA 未確定）

| 順位 | ドライバー | 周回 | 差 | 状態 | Doc51→ | Doc59→ | 走行順 | レース後の変更 |
|---|---|---|---|---|---|---|---|---|
| 1 | ANT | 57 | 0 | 完走 | 1.0 | 1.0 | 1 |  |
| 2 | RUS | 57 | 31.476 | 完走 | -1.0 | -1.0 | 2 |  |
| 3 | PIA | 57 | 33.017 | 完走 | 1.0 | 1.0 | 3 |  |
| 4 | VER | 57 | 34.254 | 完走 | 2.0 | 2.0 | 4 |  |
| 5 | NOR | 57 | 39.131 | 完走 | -2.0 | -2.0 | 5 |  |
| 6 | HAM | 57 | 57.518 | 完走 | 3.0 | 3.0 | 6 |  |
| 7 | LEC | 57 | 58.001 | 完走 | 0.0 | 0.0 | 7 |  |
| 8 | HAD | 57 | 59.323 | 完走 | -3.0 | -3.0 | 8 |  |
| 9 | LAW | 56 | +1 LAP | 完走 | 1.0 | 1.0 | 9 |  |
| 10 | BOR | 56 | +1 LAP | 完走 | 3.0 | 3.0 | 10 |  |
| 11 | BEA | 56 | +1 LAP | 完走 | 0.0 | 0.0 | 11 |  |
| 12 | HUL | 56 | +1 LAP | 完走 | 3.0 | 3.0 | 12 |  |
| 13 | COL | 56 | +1 LAP | 完走 | 1.0 | 1.0 | 13 |  |
| 14 | GAS | 56 | +1 LAP | 完走 | -2.0 | -2.0 | 14 |  |
| 15 | SAI | 56 | +1 LAP | 完走 | 1.0 | 1.0 | 15 |  |
| 16 | CAM | 56 | +1 LAP | 完走 | 2.0 | 2.0 | 16 |  |
| 17 | ALB | 55 | +2 LAPS | 完走 | 0.0 | 0.0 | 17 |  |
| 18 | PER | 55 | +2 LAPS | 完走 | 4.0 | 4.0 | 18 |  |
| 19 | BOT | 54 | +3 LAPS | 完走 | 2.0 | 2.0 | 19 |  |
|  | ALO | 34 | None | DNF | nan | nan | 20 |  |
|  | STR | 25 | None | DNF | nan | nan | 21 |  |
|  | LIN | 12 | None | DNF | nan | nan | 22 |  |

## タイヤの使い方

| ドライバー | 回数 | 並び | 詳細 |
|---|---|---|---|
| ANT | 3 | M→H→H | M(1-11) → H(12-35) → H(36-57) |
| RUS | 3 | M→H→H | M(1-11) → H(12-34) → H(35-57) |
| PIA | 3 | M→H→M | M(1-11) → H(12-33) → M(34-57) |
| VER | 3 | M→H→H | M(1-11) → H(12-31) → H(32-57) |
| NOR | 3 | M→H→M | M(1-11) → H(12-38) → M(39-57) |
| HAM | 3 | M→H→H | M(1-16) → H(17-37) → H(38-57) |
| LEC | 3 | M→H→H | M(1-15) → H(16-30) → H(31-57) |
| HAD | 3 | M→H→H | M(1-11) → H(12-31) → H(32-57) |
| LAW | 3 | M→H→H | M(1-16) → H(17-31) → H(32-56) |
| BOR | 3 | M→H→M | M(1-9) → H(10-30) → M(31-56) |
| BEA | 3 | M→M→H | M(1-13) → M(14-31) → H(32-56) |
| HUL | 3 | M→H→M | M(1-10) → H(11-37) → M(38-56) |
| COL | 3 | H→H→M | H(1-27) → H(28-46) → M(47-56) |
| GAS | 3 | M→H→H | M(1-14) → H(15-41) → H(42-56) |
| SAI | 3 | M→H→H | M(1-11) → H(12-31) → H(32-56) |
| CAM | 3 | M→H→M | M(1-10) → H(11-37) → M(38-56) |
| ALB | 3 | M→H→H | M(1-16) → H(17-33) → H(34-55) |
| PER | 3 | H→H→M | H(1-21) → H(22-45) → M(46-55) |
| BOT | 3 | M→H→H | M(1-9) → H(10-30) → H(31-54) |
| ALO | 2 | M→M | M(1-18) → M(19-34) |
| STR | 3 | M→M→H | M(1-8) → M(9-24) → H(25-25) |
| LIN | 1 | M | M(1-12) |

## ピットストップ（kind=race のみ）

| ドライバー | 周 | 静止(秒) | ピットレーン(秒) |
|---|---|---|---|
| NOR | 11 |  | 28.2 |
| NOR | 38 |  | 27.8 |
| VER | 11 |  | 28.5 |
| VER | 31 |  | 28.2 |
| BOR | 9 |  | 27.8 |
| BOR | 30 |  | 30.7 |
| HAD | 11 |  | 40.6 |
| HAD | 31 |  | 31.1 |
| GAS | 14 |  | 28.8 |
| GAS | 41 |  | 29.3 |
| PER | 21 |  | 29.4 |
| PER | 45 |  | 30.9 |
| ANT | 11 |  | 34.2 |
| ANT | 35 |  | 27.9 |
| ALO | 18 |  | 28.5 |
| LEC | 15 |  | 38.0 |
| LEC | 30 |  | 28.4 |
| STR | 8 |  | 38.5 |
| STR | 24 |  | 79.0 |
| ALB | 16 |  | 28.0 |
| ALB | 33 |  | 39.6 |
| HUL | 10 |  | 27.9 |
| HUL | 37 |  | 28.0 |
| LAW | 16 |  | 28.2 |
| LAW | 31 |  | 28.6 |
| COL | 27 |  | 34.5 |
| COL | 46 |  | 28.6 |
| HAM | 16 |  | 28.2 |
| HAM | 37 |  | 28.2 |
| CAM | 10 |  | 29.9 |
| CAM | 37 |  | 31.1 |
| SAI | 11 |  | 28.4 |
| SAI | 31 |  | 28.5 |
| RUS | 11 |  | 28.9 |
| RUS | 34 |  | 35.9 |
| BOT | 9 |  | 30.4 |
| BOT | 30 |  | 28.7 |
| PIA | 11 |  | 28.3 |
| PIA | 33 |  | 28.1 |
| BEA | 13 |  | 28.6 |
| BEA | 31 |  | 28.6 |

## ペナルティ・審議関係メッセージ（race_control 原文）

| 周 | 時刻(UTC) | No. | メッセージ |
|---|---|---|---|
| 3 | 2026-11-29T16:06:32+00:00 |  | TURN 2 INCIDENT INVOLVING CARS 41 (LIN) AND 30 (LAW) NOTED - CAUSING A COLLISION (19:03:53) |
| 4 | 2026-11-29T16:08:25+00:00 |  | FIA STEWARDS: TURN 2 INCIDENT INVOLVING CARS 41 (LIN) AND 30 (LAW) REVIEWED NO FURTHER INVESTIGATION - CAUSING A COLLISION (19:03:53) |
| 7 | 2026-11-29T16:13:46+00:00 |  | INCIDENT INVOLVING CAR 55 (SAI) NOTED - FALSE START - MOVING BEFORE SIGNAL (19:03:29) |
| 12 | 2026-11-29T16:20:28+00:00 |  | FIA STEWARDS: INCIDENT INVOLVING CAR 55 (SAI) REVIEWED NO FURTHER INVESTIGATION - FALSE START - MOVING BEFORE SIGNAL (19:03:29) |
| 12 | 2026-11-29T16:20:55+00:00 |  | INCIDENT INVOLVING CAR 18 (STR) NOTED - UNSAFE RELEASE |
| 13 | 2026-11-29T16:21:46+00:00 |  | FIA STEWARDS: INCIDENT INVOLVING CAR 18 (STR) UNDER INVESTIGATION - UNSAFE RELEASE (19:16:24) |
| 15 | 2026-11-29T16:25:14+00:00 |  | FIA STEWARDS: INCIDENT INVOLVING CAR 18 (STR) WILL BE INVESTIGATED AFTER THE RACE - UNSAFE RELEASE (19:16:24) |
| 30 | 2026-11-29T16:47:25+00:00 | 6 | BLACK AND WHITE FLAG FOR CAR 6 (HAD) - TRACK LIMITS |

## SC・VSC・赤旗・再開（race_control 原文）

| 周 | 時刻(UTC) | 種別 | メッセージ |
|---|---|---|---|
| 11 | 2026-11-29T16:19:29+00:00 | VSC | VSC DEPLOYED |
| 12 | 2026-11-29T16:20:03+00:00 | VSC | VSC ENDING |
