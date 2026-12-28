import type { Metadata } from "next";
import { Heading, PageTitle } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { Keep, Name } from "@/components/site/Text";
import { DRIVERS } from "@/lib/drivers";

export const metadata: Metadata = {
  title: "写真・図の出典",
  description: "サイトで使っている写真とコース図の、撮影者・作者とライセンスの一覧。",
  alternates: { canonical: "/credits" },
};

const LICENCE_URL: Record<string, string> = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
};

export default function CreditsPage() {
  return (
    <>
      <PageTitle title="写真・図の出典" />
      <div className={`${WRAP} on-light lg:grid lg:grid-cols-2 lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        <section>
          <Heading title="ドライバー" />
          <p className="bg-white px-4 pb-3 text-sm leading-relaxed text-ink">
            ドライバーの写真は、ウィキメディア・コモンズで公開されているものです。切り抜いて、大きさを変えて使っています。
          </p>
          <ul className="bg-white text-ink">
            {DRIVERS.map((d) => (
              <li key={d.code} className="flex flex-wrap items-baseline gap-x-3 border-t border-line px-4 py-2 text-sm">
                <a href={d.photo.page} target="_blank" rel="noopener noreferrer" className="font-black underline underline-offset-4">
                  <Name ja={d.ja} en={d.en} />
                </a>
                <Keep>
                  {d.photo.by} ({d.photo.year})
                </Keep>
                <Keep>
                  {LICENCE_URL[d.photo.licence] ? (
                    <a href={LICENCE_URL[d.photo.licence]} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-4">
                      {d.photo.licence}
                    </a>
                  ) : (
                    d.photo.licence
                  )}
                </Keep>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-3 lg:mt-0">
          <Heading title="コース" />
          <div className="bg-white px-4 pb-4 text-sm leading-relaxed text-ink">
            <p>
              「仮の図」と書いてある7つのコースの形は、公開データ{" "}
              <a href="https://github.com/bacinger/f1-circuits" target="_blank" rel="noopener noreferrer" className="font-black underline underline-offset-4">
                <Keep>bacinger/f1-circuits</Keep>
              </a>{" "}
              を使っています。
            </p>
            <div lang="en" translate="no" className="notranslate mt-3 bg-[#ededf0] p-3 text-xs">
              <p>MIT License. Copyright (c) Tomislav Bacinger</p>
              <p className="mt-2">
                Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the
                &quot;Software&quot;), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
                publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
                subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial
                portions of the Software.
              </p>
              <p className="mt-2">
                THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
                OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR
                ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
                SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
              </p>
            </div>
          </div>
          <Heading title="チーム" />
          <p className="bg-white px-4 pb-4 text-sm leading-relaxed text-ink">
            チームの名前とロゴは、それぞれのチームの商標です。どのチームのことかを示すためだけに使っています。当サイトは、F1・FIA・各チームの公式サイトではなく、提携や後援の関係もありません。
          </p>
        </section>
      </div>
    </>
  );
}
