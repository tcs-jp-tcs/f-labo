"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { EXHIBITS, exhibitById, exhibitThumb, type Exhibit } from "@/lib/museum";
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

/** 展示室。車を押すと、回して見られるページが開く */
export function MuseumHall() {
  return (
    <ul className="grid gap-3 pb-3 sm:grid-cols-2">
      {EXHIBITS.map((e) => (
        <li key={e.id}>
          <Link href={`/museum/${e.id}`} className="group block bg-white text-ink">
            <Thumb e={e} />
            <span className="flex items-end justify-between gap-3 border-t-[6px] px-4 pt-2.5 pb-3.5" style={{ borderColor: e.color }}>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[13px] font-bold text-mute">
                  <Keep className="num text-[17px]">{e.year}</Keep> <Name ja={e.team.ja} en={e.team.en} />
                </span>
                <Keep className="num text-[34px] leading-none font-extrabold group-hover:underline">{e.car.name}</Keep>
                <span className="text-[15px] font-black">
                  <Name ja={e.driver.ja} en={e.driver.en} />
                </span>
                <span className="text-[13px] text-mute">
                  <T>{e.lead}</T>
                </span>
              </span>
              <Keep className="num text-[54px] leading-[.8] font-extrabold">{e.number}</Keep>
            </span>
          </Link>
        </li>
      ))}
    </ul>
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
      <div className={`${WRAP} lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        <section className="has-[[data-full]]:z-[100] lg:sticky lg:top-[84px]">
          <GarageCar
            key={e.id}
            car={e.car}
            color={e.color}
            caption="往年の名車"
            loadingText="展示室を開けています"
            note="なぞると回ります。Fラボの手作り3Dで、チームやF1の公式のものではありません。たばこの広告は入れていません。"
          />
          <nav className="grid grid-cols-4 gap-0.5 bg-ink">
            {EXHIBITS.map((x) => {
              const on = x.id === e.id;
              return (
                <Link
                  key={x.id}
                  href={`/museum/${x.id}`}
                  replace
                  scroll={false}
                  aria-current={on ? "page" : undefined}
                  className={`border-b-[5px] pb-1.5 text-center text-[13px] leading-tight font-black ${on ? "bg-white text-ink" : "border-transparent bg-panel text-white hover:bg-[#3a3a40]"}`}
                  style={on ? { borderColor: e.color } : undefined}
                >
                  <Thumb e={x} className="mb-1" />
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
        <div className="bg-white text-ink">
          <Heading title="この車のこと" />
          <div className="flex flex-col gap-3 px-4 pt-1 pb-4 text-[16px] leading-relaxed">
            {e.story.map((s) => (
              <p key={s}>
                <T>{s}</T>
              </p>
            ))}
          </div>
          <dl className="border-b border-line">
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
              <Keep>{lang === "ja" ? `16戦${e.wins}勝` : `${e.wins} / 16`}</Keep>
            </Fact>
          </dl>
        </div>
      </div>
    </>
  );
}
