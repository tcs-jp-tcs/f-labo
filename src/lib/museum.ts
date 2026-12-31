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
 */
export type Exhibit = {
  id: string;
  year: number;
  team: { ja: string; en: string };
  driver: { ja: string; en: string };
  number: number;
  car: GarageCarInfo;
  /** シャッターの色 */
  color: string;
  /** 一覧で車の名前の下に出す1行 */
  lead: string;
  engine: string;
  displacement: string;
  /** その車でチームが勝った数 */
  wins: number;
  /** その年のレースの数。書かなければ16 */
  races?: number;
  story: string[];
};

const RED = "#d8261c";
const MCLAREN = { ja: "マクラーレン・ホンダ", en: "McLaren Honda" };
const SENNA = { ja: "アイルトン・セナ", en: "Ayrton Senna" };
const PROST = { ja: "アラン・プロスト", en: "Alain Prost" };
const car = (id: string, name: string): GarageCarInfo => ({ name, dir: `/cars/${id}/`, cockpit: [0.6, 0.62, 0] });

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
    engine: "Honda RA109E V10",
    displacement: "3490cc",
    wins: 10,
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
    engine: "Honda RA100E V10",
    displacement: "3498cc",
    wins: 6,
    story: [
      "前の年のMP4/5を進化させた車。セナとベルガーが乗り、16戦6勝でコンストラクターズタイトルを守りました。",
      "鈴鹿ではスタート直後の1コーナーでプロストと接触し、2台ともリタイア。セナの2度目のチャンピオンが決まりました。セナは1年後、わざとぶつけたことを認めています。",
    ],
  },
  {
    id: "641-prost",
    year: 1990,
    team: { ja: "フェラーリ", en: "Ferrari" },
    driver: PROST,
    number: 1,
    car: car("641-prost", "641"),
    color: "#b3120c",
    lead: "フェラーリに移ったプロストの赤い1番",
    engine: "Ferrari V12",
    displacement: "3498cc",
    wins: 6,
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
    engine: "Renault V10",
    displacement: "3493cc",
    wins: 10,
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
    engine: "Renault RS7 V10",
    displacement: "3.0L",
    wins: 11,
    races: 17,
    story: [
      "チャンピオンの1番をつけたシューマッハが9勝、チームメートのハーバートが2勝。17戦11勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。",
      "たばこの広告が禁止された国では、銘柄の場所にチーム名の「BENETTON」を書いて走りました。展示しているのは、その1995年イギリスGPの姿です。",
    ],
  },
];

export const exhibitById = (id: string) => EXHIBITS.find((e) => e.id === id);
export const exhibitThumb = (e: Exhibit) => `${e.car.dir}thumb.webp`;
/** 3Dの最初の向きと同じ、背景のない写真。ページを開いた瞬間に大きく出す */
export const exhibitCutout = (e: Exhibit) => `${e.car.dir}cutout.webp`;
