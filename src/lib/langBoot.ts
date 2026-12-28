import { AUTO_LANGUAGE } from "@/lib/siteConfig";
import { ALL_LANGUAGES } from "@/lib/languages";

export const LANG_KEY = "flabo_lang";

/**
 * 最初の描画の前に「どの言語で開くか」を決める小さなスクリプト（<head> に直接入れる）。
 *  1. 前に選んだ言語があれば、それ
 *  2. 初めてなら、端末の言語（検索エンジンの巡回は除く）
 * 日本語以外のときは、日本語が一瞬見えないように画面を隠し、LangProvider が切り替えて戻す。
 */
const CODES = Array.from(new Set(ALL_LANGUAGES.map((l) => l.code)));

export const LANG_BOOT = `(function(){try{
var C=${JSON.stringify(CODES)},A={iw:'he',nb:'no',nn:'no',fil:'tl',in:'id',jw:'jv',ji:'yi'},h=document.documentElement,s=null,l=null,a=0;
try{s=localStorage.getItem('${LANG_KEY}')}catch(e){}
if(s&&C.indexOf(s)>=0)l=s;
else if(${AUTO_LANGUAGE}&&!/bot|crawl|spider|slurp|externalhit|lighthouse|preview/i.test(navigator.userAgent)){
var L=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'ja'];
for(var i=0;i<L.length&&!l;i++){var t=String(L[i]).toLowerCase(),b=t.split('-')[0];
if(b==='zh')l=/tw|hk|mo|hant/.test(t)?'zh-TW':'zh-CN';else{b=A[b]||b;if(C.indexOf(b)>=0)l=b}}
a=1}
l=l||'ja';h.dataset.flang=l;if(l!=='ja'){if(a)h.dataset.fauto='1';h.dataset.fwait='1';setTimeout(function(){delete h.dataset.fwait},2000)}
}catch(e){}})();`;
