import type { GarageCarInfo } from "./siteConfig";

/**
 * ミュージアム（/museum）に展示する往年の名車。車を足すときは、public/cars/{id}/ に3Dのデータと
 * thumb.webp を置いて、ここに1つ書き足す（ページ・一覧・サイトマップは自動で増える）。
 * 日本語の文を足したら、lib/i18n.ts に英語・ポルトガル語・スペイン語も足す。
 *
 * 数字の出どころ（2026-12-29 に確認）:
 * - MP4/5: Honda公式 global.honda/en/F1/machine/1989_McLarenHondaMP45/、勝敗の内訳は Wikipedia「McLaren MP4/5」
 * - MP4/5B: Honda公式 global.honda/en/F1/machine/1990_McLarenHondaMP45B/、勝利数は Wikipedia「McLaren MP4/5」
 * - 641: ferrari.com/en-EN/formula1/f1-90、勝利数は Wikipedia「Ferrari 641」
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
  /** その車でチームが勝った数（全16戦） */
  wins: number;
  story: string[];
};

const RED = "#d8261c";
const MCLAREN = { ja: "マクラーレン・ホンダ", en: "McLaren Honda" };
const SENNA = { ja: "アイルトン・セナ", en: "Ayrton Senna" };
const PROST = { ja: "アラン・プロスト", en: "Alain Prost" };
const car = (id: string, name: string): GarageCarInfo => ({ name, dir: `/cars/${id}/`, cockpit: [0.6, 0.62, 0] });

const MP45 = { year: 1989, team: MCLAREN, color: RED, engine: "Honda RA109E V10", displacement: "3490cc", wins: 10 };
const MP45_STORY = "1989年は、ターボが禁止されて自然吸気エンジンだけになった最初の年。MP4/5は16戦10勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。";

export const EXHIBITS: Exhibit[] = [
  {
    ...MP45,
    id: "mp4-5-senna",
    driver: SENNA,
    number: 1,
    car: car("mp4-5-senna", "MP4/5"),
    lead: "鈴鹿のシケインで、プロストと接触",
    story: [
      MP45_STORY,
      "セナはこの車で6勝。鈴鹿では終盤のシケインでプロストと接触し、コースに戻って1位でゴールしましたが、失格になりました。",
    ],
  },
  {
    ...MP45,
    id: "mp4-5-prost",
    driver: PROST,
    number: 2,
    car: car("mp4-5-prost", "MP4/5"),
    lead: "同じチームのセナに勝ち、3度目の王者に",
    story: [
      MP45_STORY,
      "プロストはこの車で4勝。鈴鹿のシケインでの接触でリタイアしましたが、セナの失格で3度目のチャンピオンが決まりました。",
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
];

export const exhibitById = (id: string) => EXHIBITS.find((e) => e.id === id);
export const exhibitThumb = (e: Exhibit) => `${e.car.dir}thumb.webp`;
