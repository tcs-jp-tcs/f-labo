"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useLang } from "@/components/LangProvider";
import HALL from "@/data/museumHall.json";
import { EXHIBITS, exhibitById, exhibitCutout, exhibitThumb, type Exhibit } from "@/lib/museum";
import { Heading, PageTitle } from "./Blocks";
import GarageCar from "./GarageCar";
import { WRAP } from "./layoutClass";
import { Keep, Name, T } from "./Text";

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

type HallView = (typeof HALL)["sp"];

/** ホールの1枚絵の上に、車ごとの押せる場所と名札を重ねる。位置は絵と一緒に書き出した割合（%） */
function Hall({ src, view, wide, className }: { src: string; view: HallView; wide: boolean; className: string }) {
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
          ? { left: `${left + (right - left) * (i ? 0.5 : 0.4)}%`, top: `${bottom + 0.8}%`, transform: "translateX(-50%)", textAlign: "center" }
          : {
              top: `${y0 + (bottom - y0) * (i === EXHIBITS.length - 1 ? 0.42 : 0.21)}%`, // 次の車の羽根にかからない高さ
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
            <span className="pointer-events-auto absolute flex flex-col leading-tight font-black whitespace-nowrap" style={tag}>
              <Keep className="num text-[13px] text-[#c9c9cf] md:text-[11px] lg:text-[14px]">
                {e.year} #{e.number}
              </Keep>
              <Keep className="num text-[27px] leading-none font-extrabold group-hover:underline md:text-[20px] lg:text-[30px]">{e.car.name}</Keep>
              <span className="mt-0.5 text-[12.5px] md:text-[11px] lg:text-[14px]">
                <Name ja={e.driver.ja} en={e.driver.en} />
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

/** 1台の展示。下の小さな写真で、ほかの車へすぐ移れる */
export function MuseumExhibit({ id }: { id: string }) {
  const { lang } = useLang();
  const e = exhibitById(id);
  const poster = useMemo(() => (e ? { src: exhibitCutout(e), from: takeOff(e.id) } : undefined), [e]);
  if (!e) return null;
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
            note="なぞると回ります。Fラボの手作り3Dで、チームやF1の公式のものではありません。たばこの広告は入れていません。"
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
          <dl className="border-b border-line lg:border-s lg:border-b-0">
            <Fact label="カーナンバー">
              <Keep className="num text-2xl leading-none">{e.number}</Keep>
            </Fact>
            <Fact label="エンジン">
              <Keep>{e.engine}</Keep>
            </Fact>
            <Fact label="排気量">
              <Keep>{e.displacement}</Keep>
            </Fact>
            <Fact label="この車の優勝">
              <Keep>{lang === "ja" ? `${e.races ?? 16}戦${e.wins}勝` : `${e.wins} / ${e.races ?? 16}`}</Keep>
            </Fact>
          </dl>
        </div>
      </div>
    </>
  );
}
