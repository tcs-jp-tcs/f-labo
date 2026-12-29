import { getCircuitGuides } from "@/lib/circuitGuide";
import { PageTitle, RaceTabs } from "./Blocks";
import { WRAP } from "./layoutClass";
import { T } from "./Text";
import { TrackTiles } from "./Track";

/** 図鑑の一覧（/circuits と /en/circuits で共通） */
export default async function CircuitsView() {
  const guides = await getCircuitGuides();
  const old = guides.filter((g) => !g.round);
  return (
    <>
      <PageTitle title="サーキット図鑑" right={<T>2027年の開催順</T>} />
      <RaceTabs />
      <div className={`${WRAP} lg:pt-3 lg:pb-8`}>
        <TrackTiles guides={guides.filter((g) => g.round)} />
        {old.length > 0 && (
          <>
            <h2 className="bg-weave p-4 text-base font-black">
              <T>2027年は開催がないコース</T>
            </h2>
            <TrackTiles guides={old} />
          </>
        )}
      </div>
    </>
  );
}
