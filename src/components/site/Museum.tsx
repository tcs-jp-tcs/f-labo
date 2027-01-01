"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useLang } from "@/components/LangProvider";
import HALL from "@/data/museumHall.json";
import { EXHIBITS, exhibitById, exhibitCutout, exhibitThumb, type Exhibit } from "@/lib/museum";
import { PLACES, SEASONS, parseResult, tally, type Season } from "@/lib/museumResults";
import { Heading, PageTitle } from "./Blocks";
import GarageCar from "./GarageCar";
import { WRAP } from "./layoutClass";
import { Keep, Name, Place, T } from "./Text";

/* eslint-disable @next/next/no-img-element -- 大きさを合わせて書き出してある小さな画像なので、そのまま配る */

function Thumb({ e, className = "" }: { e: Exhibit; className?: string }) {
  const { lang } = useLang();
  return (
    <img
      src={exhibitThumb(e)}
      alt={`${e.year} ${e.car.name} ${lang === "ja" ? e.driver.ja : e.driver.en}`}
      width={672}
      height={420}
      loading="lazy"
      className={`aspect-[8/5] w-full object-cover ${className}`}
    />
  );
}

/** ホールで押した車が画面のどこにあったか。次のページで、そこから大きく飛んでくる */
let tapped: { id: string; at: DOMRect; time: number } | null = null;
const takeOff = (id: string) => () => (tapped?.id === id && performance.now() - tapped.time < 4000 ? tapped.at : null);

/** 台の横のせまい所に入らない長い名前だけ、名と姓の間で折り返す */
function WrapName({ ja, en }: { ja: string; en: string }) {
  const { lang } = useLang();
  const parts = lang === "ja" ? ja.split(/(?<=・)/) : en.split(/(?<= )/);
  return (
    <Keep>
      {parts.map((p) => (
        <span key={p} className="inline-block whitespace-pre">
          {p}
        </span>
      ))}
    </Keep>
  );
}

type HallView = (typeof HALL)["sp"];

/** ホールの1枚絵の上に、車ごとの押せる場所と名札を重ねる。位置は絵と一緒に書き出した割合（%） */
function Hall({ src, view, wide, className }: { src: string; view: HallView; wide: boolean; className: string }) {
  const front = Math.max(...view.cars.map((c) => c.base[2])); // いちばん手前の台の下のはし
  return (
    <div className={`relative mx-auto w-full overflow-hidden ${className}`} style={{ aspectRatio: 1 / view.aspect }}>
      <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full" />
      {EXHIBITS.map((e, i) => {
        const spot = view.cars.find((c) => c.id === e.id);
        if (!spot) return null;
        const [x0, y0, x1, y1] = spot.car;
        const [left, right, bottom] = spot.base;
        const box = { left: `${x0}%`, top: `${y0}%`, width: `${x1 - x0}%`, height: `${y1 - y0}%` };
        const toLeft = left > 100 - right; // 台の空いている側に名札を置く
        const tag: React.CSSProperties = wide
          ? {
              left: `${(left + right) / 2}%`,
              textAlign: "center",
              // 奥の列は、手前の台に重ならないように車の上へ。手前の列は台の下へ
              ...(bottom < front - 5 ? { top: `${y0 - 1}%`, transform: "translate(-50%, -100%)" } : { bottom: "0.5%", transform: "translateX(-50%)" }),
            }
          : {
              top: `${y0 + (bottom - y0) * (i === EXHIBITS.length - 1 ? 0.42 : 0.21)}%`, // 次の車の羽根にかからない高さ
              maxWidth: `${(toLeft ? left : 100 - right) - 1}%`,
              ...(toLeft ? { right: `${100 - left + 0.5}%`, textAlign: "right" } : { left: `${right + 0.5}%`, textAlign: "left" }),
            };
        return (
          <Link
            key={e.id}
            href={`/museum/${e.id}`}
            className="group pointer-events-none absolute inset-0 text-white outline-none"
            onClick={(ev) => {
              const car = ev.currentTarget.querySelector("[data-car]");
              if (car) tapped = { id: e.id, at: car.getBoundingClientRect(), time: performance.now() };
            }}
          >
            <span
              data-car
              className="pointer-events-auto absolute rounded-[50%] transition group-hover:bg-[radial-gradient(closest-side,rgb(255_255_255/.28),transparent)] group-focus-visible:outline-3 group-focus-visible:outline-white"
              style={box}
            />
            <span className="pointer-events-auto absolute flex flex-col leading-tight font-black whitespace-nowrap md:max-lg:leading-none" style={tag}>
              <Keep className="num text-[13px] text-[#c9c9cf] md:text-[10px] lg:text-[14px]">
                {e.year} #{e.number}
              </Keep>
              <Keep className="num text-[27px] leading-none font-extrabold group-hover:underline md:text-[17px] lg:text-[30px]">{e.car.name}</Keep>
              <span className={`mt-0.5 text-[12.5px] md:text-[11px] lg:text-[14px] ${wide ? "" : "whitespace-normal"}`}>
                {wide ? <Name ja={e.driver.ja} en={e.driver.en} /> : <WrapName {...e.driver} />}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/** 展示ホール。台に並んだ車を押すと、その車が大きく出てくる */
export function MuseumHall() {
  return (
    <div className="bg-[#0b0b0d]">
      <Hall src="/images/museum/hall-sp.webp" view={HALL.sp} wide={false} className="max-w-[560px] md:hidden" />
      <Hall src="/images/museum/hall-pc.webp" view={HALL.pc} wide className="hidden max-w-[1600px] md:block" />
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-t border-line px-4 py-2.5">
      <dt className="text-[15px] font-bold">
        <T>{label}</T>
      </dt>
      <dd className="text-end text-[17px] font-black">{children}</dd>
    </div>
  );
}

const surname = (d: { ja: string; en: string }) => ({ ja: d.ja.split("・").pop()!, en: d.en.split(" ").pop()! });

/** ドライバーズランキングの順位。1位は「年間王者」 */
function Rank({ n }: { n: number }) {
  const { lang } = useLang();
  return n === 1 ? <T>年間王者</T> : <Keep>{lang === "ja" ? `${n}位` : `P${n}`}</Keep>;
}

/** 乗った2人の、その年の成績。この車のドライバーが上 */
function Drivers({ season, color }: { season: Season; color: string }) {
  return (
    <ul className="lg:grid lg:grid-cols-2">
      {season.drivers.map((d) => {
        const t = tally(d.results);
        const cells: [string, React.ReactNode][] = [
          ["優勝", t.wins],
          ["表彰台", t.podiums],
          ["ポール", t.poles],
          ["ポイント", d.points],
        ];
        return (
          <li key={d.en} className="border-t border-line px-4 py-3 lg:even:border-s">
            <div className="flex items-center gap-2.5">
              <Keep className="num min-w-7 text-xl font-extrabold">
                {d.number}
              </Keep>
              <span className="text-[18px] leading-tight font-black">
                <Name ja={d.ja} en={d.en} />
                {d.rank > 1 && (
                  <span className="mt-1 block text-[14px] font-bold">
                    <T>ドライバーズランキング</T> <Rank n={d.rank} />
                  </span>
                )}
              </span>
              {d.rank === 1 && (
                <span className="ms-auto shrink-0 px-2 py-1 text-[15px] font-black text-white" style={{ background: color }}>
                  <Rank n={1} />
                </span>
              )}
            </div>
            <dl className="mt-2.5 grid grid-cols-4 text-center">
              {cells.map(([label, v]) => (
                <div key={label} className="flex flex-col-reverse border-s border-line first:border-s-0">
                  <dt className="text-[13px] font-bold">
                    <T>{label}</T>
                  </dt>
                  <dd>
                    <Keep className="num text-[26px] leading-none font-extrabold">{v}</Keep>
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}

function ResultCell({ r, color }: { r: string; color: string }) {
  const { lang } = useLang();
  const { pos, pole } = parseResult(r);
  const n = Number(pos);
  const win = n === 1;
  return (
    <td className={`border-s border-line px-1 py-2 text-center text-[15px] font-black ${win ? "text-white" : n <= 3 ? "bg-[#e3e3e8]" : ""}`} style={win ? { background: color } : undefined}>
      {n ? <Keep>{lang === "ja" ? `${n}位` : n}</Keep> : <span className="text-[13px] font-bold"><T>{pos === "D" ? "失格" : "リタイア"}</T></span>}
      {pole && <Keep className="num ms-1 text-[12px] font-bold">PP</Keep>}
    </td>
  );
}

/** 全レースの結果。パソコンでは前半と後半を横に並べる */
function Races({ season, color }: { season: Season; color: string }) {
  const rounds = season.rounds.split(" ");
  const results = season.drivers.map((d) => d.results.split(" "));
  const half = Math.ceil(rounds.length / 2);
  return (
    <div className="lg:grid lg:grid-cols-2 lg:items-start">
      {[0, half].map((from) => (
        <table key={from} className="w-full table-fixed border-b border-line lg:even:border-s">
          <colgroup>
            <col className="w-[44%]" />
            <col span={2} />
          </colgroup>
          <thead className={from ? "max-lg:sr-only" : ""}>
            <tr className="bg-panel text-[13px] text-white">
              <th scope="col" className="px-4 py-2 text-start">
                <T>レース</T>
              </th>
              {season.drivers.map((d) => (
                <th key={d.en} scope="col" className="py-2 tracking-tighter whitespace-nowrap max-[350px]:text-[11px]">
                  <Name {...surname(d)} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rounds.slice(from, from + half).map((code, i) => (
              <tr key={code} className="border-t border-line">
                <th scope="row" className="py-2 ps-3 pe-1 text-start text-[15px] leading-tight font-bold max-[380px]:ps-1.5 max-[380px]:text-[14px] lg:ps-4">
                  <Keep className="num me-1.5 inline-block w-5 text-end">{from + i + 1}</Keep>
                  <Place {...PLACES[code]} />
                </th>
                {results.map((r, k) => (
                  <ResultCell key={k} r={r[from + i]} color={color} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

/** 1台の展示。下の小さな写真で、ほかの車へすぐ移れる */
export function MuseumExhibit({ id }: { id: string }) {
  const { lang } = useLang();
  const e = exhibitById(id);
  const poster = useMemo(() => (e ? { src: exhibitCutout(e), from: takeOff(e.id) } : undefined), [e]);
  if (!e) return null;
  const season: Season = SEASONS[e.id];
  const races = season.rounds.split(" ").length;
  const wins = season.drivers.reduce((sum, d) => sum + tally(d.results).wins, 0);
  const { maker, model, layout, displacement, power } = e.engine;
  return (
    <>
      <PageTitle
        title={
          <>
            <Keep className="num">{e.car.name}</Keep>
            <span className="mt-0.5 block text-[15px] leading-snug font-bold lg:text-lg">
              <Name ja={e.driver.ja} en={e.driver.en} />
            </span>
          </>
        }
        right={
          <>
            <Keep className="num text-lg lg:text-2xl">{e.year}</Keep>
            <span className="block">
              <Name ja={e.team.ja} en={e.team.en} />
            </span>
          </>
        }
        back={{ href: "/museum", label: "ミュージアム" }}
        className="text-white"
        style={{ background: e.color }}
      />
      <div className={`${WRAP} lg:pt-3 lg:pb-8`}>
        <section className="relative z-10 has-[[data-full]]:z-[100]">
          <GarageCar
            key={e.id}
            car={e.car}
            color={e.color}
            caption="往年の名車"
            loadingText="3Dを用意しています"
            height="h-[min(56svh,420px)] lg:h-[min(70svh,680px)]"
            poster={poster}
            note="なぞると回ります。Fラボの手作り3Dで、チームやF1の公式のものではありません。"
          />
          <nav className="grid auto-cols-fr grid-flow-col gap-0.5 bg-ink">
            {EXHIBITS.map((x) => {
              const on = x.id === e.id;
              return (
                <Link
                  key={x.id}
                  href={`/museum/${x.id}`}
                  replace
                  scroll={false}
                  aria-current={on ? "page" : undefined}
                  className={`border-b-[5px] pb-1.5 text-center lg:flex lg:items-center lg:gap-3 lg:pb-0 lg:text-start text-[13px] leading-tight font-black ${on ? "bg-white text-ink" : "border-transparent bg-panel text-white hover:bg-[#3a3a40]"}`}
                  style={on ? { borderColor: e.color } : undefined}
                >
                  <Thumb e={x} className="mb-1 lg:mb-0 lg:w-[46%]" />
                  <Keep>
                    <span className="num block text-[15px]">{x.car.name}</span>
                    <span className="num">
                      {x.year} #{x.number}
                    </span>
                  </Keep>
                </Link>
              );
            })}
          </nav>
        </section>
        <div className="bg-white text-ink lg:mt-3 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <Heading title="この車のこと" />
            <div className="flex flex-col gap-3 px-4 pt-1 pb-4 text-[16px] leading-relaxed">
              {e.story.map((s) => (
                <p key={s}>
                  <T>{s}</T>
                </p>
              ))}
            </div>
          </div>
          <div className="border-b border-line lg:border-s lg:border-b-0">
            <p className="border-t border-line px-4 py-2.5 text-xl font-black lg:border-t-0 lg:pt-4">
              <Keep>{lang === "ja" ? `${e.year}年` : e.year}</Keep>
            </p>
            <dl>
              <Fact label="パワーユニット">
                <Name ja={maker.ja} en={maker.en} />
                {model && <Keep className="ms-1.5">{model}</Keep>}
              </Fact>
              <Fact label="パワーユニットの形">
                <T>{layout}</T>
              </Fact>
              <Fact label="排気量">
                <Keep>{displacement}</Keep>
              </Fact>
              {power && (
                <Fact label="馬力">
                  <Keep>
                    {lang === "ja"
                      ? `${power.note === "約" ? "約" : ""}${power.hp}馬力${power.note === "以上" ? "以上" : ""}`
                      : `${power.note === "約" ? "~" : ""}${power.hp}${power.note === "以上" ? "+" : ""} hp`}
                  </Keep>
                </Fact>
              )}
              <Fact label="変速機">
                <T>{e.gearbox}</T>
              </Fact>
              <Fact label="この車の優勝">
                <Keep>{lang === "ja" ? `${races}戦${wins}勝` : `${wins} / ${races}`}</Keep>
              </Fact>
              <Fact label="コンストラクターランキング">
                <Keep>{lang === "ja" ? `${season.teamRank}位` : `P${season.teamRank}`}</Keep>
              </Fact>
            </dl>
          </div>
        </div>
        <section className="bg-white text-ink lg:mt-3">
          <Heading title="ドライバーと成績" />
          <Drivers season={season} color={e.color} />
        </section>
        <section className="bg-white text-ink lg:mt-3">
          <Heading title="全レースの結果" />
          <Races season={season} color={e.color} />
          <p className="px-4 py-3 text-[13px] leading-relaxed">
            <T>PPはポールポジション（予選1位でのスタート）。</T>
            {season.best11 && (
              <span className="block">
                <T>この年のドライバーのポイントは、良い成績の11戦ぶんだけを数えるきまりでした。</T>
              </span>
            )}
          </p>
        </section>
      </div>
    </>
  );
}
