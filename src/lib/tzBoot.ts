export const TZ_KEY = "flabo_tz";

/**
 * サーバーは見る人の地域を知らないので、最初の画面は既定の時間帯で作られる。
 * 端末（または前に選んだ地域）がそれと違うときは、時刻と地域名（.tzv）だけを隠しておき、
 * TzProvider がその人の時間に直してから見せる。直せなかったときも2秒で見せる。
 */
export const tzBoot = (defaultTz: string) => `(function(){try{
var h=document.documentElement,z=null;
try{z=localStorage.getItem('${TZ_KEY}')}catch(e){}
z=z||Intl.DateTimeFormat().resolvedOptions().timeZone;
if(z&&z!=='${defaultTz}'){h.dataset.tzwait='1';setTimeout(function(){delete h.dataset.tzwait},2000)}
}catch(e){}})();`;
