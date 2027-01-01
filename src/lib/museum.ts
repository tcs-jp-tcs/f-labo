import { SEASONS } from "./museumResults";
import type { GarageCarInfo } from "./siteConfig";

/**
 * ミュージアム（/museum）に展示する往年の名車。車を足すときは、public/cars/{id}/ に3Dのデータと
 * thumb.webp・cutout.webp を置いて、ここに1つ書き足す（ページ・一覧・サイトマップは自動で増える）。
 * ホールの絵（public/images/museum/）と src/data/museumHall.json も、共有フォルダ f1-museum の道具で作り直す。
 * 日本語の文を足したら、lib/i18n.ts に英語・ポルトガル語・スペイン語も足す。
 *
 * 数字の出どころ（2026-12-29 に確認）:
 * - MP4/5: Honda公式 global.honda/en/F1/machine/1989_McLarenHondaMP45/、勝敗の内訳は Wikipedia「McLaren MP4/5」
 * - MP4/5B: Honda公式 global.honda/en/F1/machine/1990_McLarenHondaMP45B/、勝利数は Wikipedia「McLaren MP4/5」
 * - FW14B: ウィリアムズ公式 williamsf1.com「Nigel Mansell and the FW14B: An iconic duo」、排気量とタイトルは Wikipedia「Williams FW14」
 * - 641: ferrari.com/en-EN/formula1/f1-90、勝利数は Wikipedia「Ferrari 641」
 * - B195: 勝敗の内訳とタイトルは Wikipedia「Benetton B195」（2027-01-01 に確認）、エンジンは Renault RS7 の 3.0L V10。排気量の細かい数字は資料で割れる（2998cc／3000cc）ので 3.0L と書く
 * - RB19: 22戦21勝・勝率・10連勝・シンガポールは formula1.com「IN NUMBERS: The remarkable records …」（2023-12-14）、パワーユニットと排気量は
 *   Honda公式 global.honda/en/F1/machine/2023_RedBullRB19/（2027-01-01 に確認）。馬力は公表されず、資料で割れるので書かない
 * - 馬力: Honda公式（MP4/5・MP4/5B）、ferrari.com（641）、ジンスハイム技術博物館 sinsheim.technik-museum.de（B195、約700馬力）。
 *   FW14B は資料によって700〜800馬力と割れるので書かない
 * - 変速機: Honda公式、ferrari.com、Wikipedia の各車のページ。FW14B のエンジンは RS3C で始まり、途中から RS4（f1technical.net）
 * - その年の全レースの結果とポイントは lib/museumResults.ts（車を足すときは、そこにも1つ足す）
 */
export type Exhibit = {
  id: keyof typeof SEASONS;
  year: number;
  team: { ja: string; en: string };
  driver: { ja: string; en: string };
  number: number;
  car: GarageCarInfo;
  /** シャッターの色 */
  color: string;
  /** 一覧で車の名前の下に出す1行 */
  lead: string;
  engine: {
    maker: { ja: string; en: string };
    /** エンジンの型式。公式の資料で決められないときは書かない */
    model?: string;
    /** 形。「V型10気筒」 */
    layout: "V型10気筒" | "V型12気筒" | "V型6気筒ターボ";
    displacement: string;
    /** 馬力。資料で割れるときは書かない */
    power?: { hp: number; note?: "約" | "以上" };
  };
  gearbox: "6速マニュアル" | "6速セミオートマ" | "7速セミオートマ" | "8速セミオートマ";
  story: string[];
};

const RED = "#d8261c";
const MCLAREN = { ja: "マクラーレン・ホンダ", en: "McLaren Honda" };
const HONDA = { ja: "ホンダ", en: "Honda" };
const RENAULT = { ja: "ルノー", en: "Renault" };
const FERRARI = { ja: "フェラーリ", en: "Ferrari" };
const V10 = "V型10気筒";
const SENNA = { ja: "アイルトン・セナ", en: "Ayrton Senna" };
const PROST = { ja: "アラン・プロスト", en: "Alain Prost" };
const car = (id: Exhibit["id"], name: string): GarageCarInfo => ({ name, dir: `/cars/${id}/`, cockpit: [0.6, 0.62, 0] });

export const EXHIBITS: Exhibit[] = [
  {
    id: "mp4-5-senna",
    year: 1989,
    team: MCLAREN,
    driver: SENNA,
    number: 1,
    car: car("mp4-5-senna", "MP4/5"),
    color: RED,
    lead: "鈴鹿のシケインで、プロストと接触",
    engine: { maker: HONDA, model: "RA109E", layout: V10, displacement: "3490cc", power: { hp: 685 } },
    gearbox: "6速マニュアル",
    story: [
      "1989年は、ターボが禁止されて自然吸気エンジンだけになった最初の年。MP4/5は16戦10勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。",
      "セナはこの車で6勝。鈴鹿では終盤のシケインでプロストと接触し、コースに戻って1位でゴールしましたが、失格になりました。",
    ],
  },
  {
    id: "mp4-5b-senna",
    year: 1990,
    team: MCLAREN,
    driver: SENNA,
    number: 27,
    car: car("mp4-5b-senna", "MP4/5B"),
    color: RED,
    lead: "セナが2度目の王者になった車",
    engine: { maker: HONDA, model: "RA100E", layout: V10, displacement: "3498cc", power: { hp: 680, note: "以上" } },
    gearbox: "6速マニュアル",
    story: [
      "前の年のMP4/5を進化させた車。セナとベルガーが乗り、16戦6勝でコンストラクターズタイトルを守りました。",
      "鈴鹿ではスタート直後の1コーナーでプロストと接触し、2台ともリタイア。セナの2度目のチャンピオンが決まりました。セナは1年後、わざとぶつけたことを認めています。",
    ],
  },
  {
    id: "641-prost",
    year: 1990,
    team: FERRARI,
    driver: PROST,
    number: 1,
    car: car("641-prost", "641"),
    color: "#b3120c",
    lead: "フェラーリに移ったプロストの赤い1番",
    engine: { maker: FERRARI, layout: "V型12気筒", displacement: "3498cc", power: { hp: 680 } },
    gearbox: "7速セミオートマ",
    story: [
      "フェラーリに移ったプロストが、チャンピオンの1番をつけて走った車。F1-90とも呼ばれます。プロストが5勝、マンセルが1勝しました。",
      "フランスでの勝利は、フェラーリのF1通算100勝目。タイトルをセナと争いましたが、鈴鹿の1コーナーの接触で決着しました。",
    ],
  },
  {
    id: "fw14b-mansell",
    year: 1992,
    team: { ja: "ウィリアムズ・ルノー", en: "Williams Renault" },
    driver: { ja: "ナイジェル・マンセル", en: "Nigel Mansell" },
    number: 5,
    car: car("fw14b-mansell", "FW14B"),
    color: "#14357f",
    lead: "マンセルを初めての王者にした車",
    engine: { maker: RENAULT, model: "RS3C / RS4", layout: V10, displacement: "3493cc" },
    gearbox: "6速セミオートマ",
    story: [
      "コンピューターで車の高さを保つ「アクティブサスペンション」を積んだ車。16戦10勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。",
      "マンセルはこの車で9勝。1シーズンに9勝したのは、F1で初めてでした。5戦を残した第11戦ハンガリーで、初めてのチャンピオンを決めました。",
    ],
  },
  {
    id: "b195-schumacher",
    year: 1995,
    team: { ja: "ベネトン・ルノー", en: "Benetton Renault" },
    driver: { ja: "ミハエル・シューマッハ", en: "Michael Schumacher" },
    number: 1,
    car: car("b195-schumacher", "B195"),
    color: "#0f7fc4",
    lead: "シューマッハが2年続けて王者になった車",
    engine: { maker: RENAULT, model: "RS7", layout: V10, displacement: "3.0L", power: { hp: 700, note: "約" } },
    gearbox: "6速セミオートマ",
    story: [
      "チャンピオンの1番をつけたシューマッハが9勝、チームメートのハーバートが2勝。17戦11勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。",
      "展示しているのは、1995年イギリスGPの姿です。",
    ],
  },
  {
    id: "rb19-verstappen",
    year: 2023,
    team: { ja: "レッドブル", en: "Red Bull Racing" },
    driver: { ja: "マックス・フェルスタッペン", en: "Max Verstappen" },
    number: 1,
    car: car("rb19-verstappen", "RB19"),
    color: "#1b2a5c",
    lead: "22戦21勝。F1の勝率の新記録を作った車",
    engine: { maker: HONDA, model: "RBPTH001", layout: "V型6気筒ターボ", displacement: "1.6L" },
    gearbox: "8速セミオートマ",
    story: [
      "2023年の22戦で21勝。勝率は95%をこえ、1988年にマクラーレンMP4/4が作った記録（16戦15勝）を抜いて、1シーズンのF1新記録になりました。勝てなかったのは第15戦シンガポールだけです。",
      "フェルスタッペンはこの車で、1シーズン最多の19勝。マイアミからイタリアまでの10連勝も新記録でした。チームメートのペレスが2勝しています。",
      "展示しているのは、2023年オーストリアGPの姿です。",
    ],
  },
];

export const exhibitById = (id: string) => EXHIBITS.find((e) => e.id === id);
export const exhibitThumb = (e: Exhibit) => `${e.car.dir}thumb.webp`;
/** 3Dの最初の向きと同じ、背景のない写真。ページを開いた瞬間に大きく出す */
export const exhibitCutout = (e: Exhibit) => `${e.car.dir}cutout.webp`;
