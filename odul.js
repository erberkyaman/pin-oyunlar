/* Pin oyunları — kademeli ödül seçici.
   Kodlar ve kademeler kodlar.js dosyasındadır; bu dosyayı değiştirmeniz gerekmez. */
window.PinOdul = (function(){
  // Kademeleri en iyiden en düşüğe sıralar
  function kademeler(oyun){
    const tanim = (window.PIN_ODUL || {})[oyun];
    if(!tanim || !Array.isArray(tanim.kademeler) || !tanim.kademeler.length) return null;
    const list = tanim.kademeler.filter(k => Array.isArray(k.kodlar) && k.kodlar.length);
    const puanli = list.some(k => typeof k.enAz === "number");
    list.sort(puanli
      ? (a, b) => b.enAz - a.enAz
      : (a, b) => (a.enFazla ?? Infinity) - (b.enFazla ?? Infinity));
    return { tur: puanli ? "puan" : "hamle", list };
  }

  function uygunMu(k, tur, deger){
    return tur === "puan" ? deger >= k.enAz : (k.enFazla == null || deger <= k.enFazla);
  }

  // Aynı cihazda aynı kademe için hep aynı kodu verir
  function kodCek(oyun, k){
    const anahtar = `pinOdul:${oyun}:${k.oran}`;
    let kayitli = null;
    try { kayitli = localStorage.getItem(anahtar); } catch(e) {}
    if(kayitli && k.kodlar.includes(kayitli)) return kayitli;
    const kod = k.kodlar[Math.floor(Math.random() * k.kodlar.length)];
    try { localStorage.setItem(anahtar, kod); } catch(e) {}
    return kod;
  }

  /* sec("canavar", 650) → { oran, kod, sonraki } ya da kademe yoksa null.
     sonraki: bir üst kademe { esik, oran } (en üstteyse null).
     kodlar.js yüklenemezse yedek ({kod, oran}) döner. */
  function sec(oyun, deger, yedek){
    const k = kademeler(oyun);
    if(!k) return yedek ? { oran: yedek.oran, kod: yedek.kod, sonraki: null } : null;
    const i = k.list.findIndex(x => uygunMu(x, k.tur, deger));
    if(i < 0) return null;
    const ust = i > 0 ? k.list[i - 1] : null;
    return {
      oran: k.list[i].oran,
      kod: kodCek(oyun, k.list[i]),
      sonraki: ust ? { esik: k.tur === "puan" ? ust.enAz : ust.enFazla, oran: ust.oran } : null
    };
  }

  // Giriş ekranları için: [{ esik, oran }] en düşükten en iyiye; tur = "puan" | "hamle"
  function tablo(oyun){
    const k = kademeler(oyun);
    if(!k) return null;
    return { tur: k.tur, list: k.list.map(x => ({ esik: k.tur === "puan" ? x.enAz : x.enFazla, oran: x.oran })).reverse() };
  }

  return { sec, tablo };
})();
