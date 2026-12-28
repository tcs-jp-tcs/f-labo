import type { Metadata } from "next";
import CircuitsView from "@/components/site/CircuitsView";
import { altLinks } from "@/lib/altLinks";

// 図鑑はSupabaseの最新状態を常に反映（静的化させない）
export const revalidate = 0;

export const metadata: Metadata = {
  title: "サーキット図鑑 F1全コースのコース図",
  description: "F1を開催する全サーキットのコース図、1周の長さ、コーナー数、最速ラップ記録、歴代の優勝者をまとめた図鑑。",
  alternates: altLinks("/circuits", "/en/circuits", "ja"),
};

export default CircuitsView;
