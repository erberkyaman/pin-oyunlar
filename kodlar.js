/* ==========================================================
   PIN OYUNLARI — İNDİRİM KADEMELERİ VE KODLAR
   Kampanya kodlarını yalnızca bu dosyadan değiştirin.

   Her oyunun bir "kademeler" listesi var. Her kademe:
     oran   : ekranda görünen indirim, örn. "%20"
     kodlar : bu kademe için kod listesi. Tek kod da olur,
              toplu kod listesi de ("KOD1", "KOD2", ... ).
              Listeden rastgele bir kod verilir. Aynı telefonda
              aynı kademe tekrar kazanılırsa aynı kod gösterilir.

   Kart oyunları (hamle = açılan kart çifti sayısı):
     enFazla : bu kadar hamle VE ALTINDA bitirene bu kademe.
               null = sınırsız (herkese verilen taban indirim).
     4 çiftli oyunda en iyi ihtimal 4 hamledir.

   Şekerden Kaç! (puan):
     enAz    : bu kadar puan VE ÜSTÜ toplayana bu kademe.
               En düşük enAz değeri, indirim için gereken
               minimum puandır (altında kalan kod alamaz).

   Kademelerin sırası önemli değil, oyun kendisi sıralar.
   ========================================================== */
window.PIN_ODUL = {

  // index.html — fotoğraflı kart eşleştirme
  fotoKart: {
    kademeler: [
      { enFazla: 6,    oran: "%20", kodlar: ["FOTO20-ORNEK1", "FOTO20-ORNEK2", "FOTO20-ORNEK3"] },
      { enFazla: 9,    oran: "%15", kodlar: ["FOTO15-ORNEK1", "FOTO15-ORNEK2", "FOTO15-ORNEK3"] },
      { enFazla: null, oran: "%10", kodlar: ["FOTO10-ORNEK1", "FOTO10-ORNEK2", "FOTO10-ORNEK3"] }
    ]
  },

  // pixel.html — piksel kart eşleştirme
  pikselKart: {
    kademeler: [
      { enFazla: 6,    oran: "%20", kodlar: ["PIKSEL20-ORNEK1", "PIKSEL20-ORNEK2"] },
      { enFazla: 9,    oran: "%15", kodlar: ["PIKSEL15-ORNEK1", "PIKSEL15-ORNEK2"] },
      { enFazla: null, oran: "%10", kodlar: ["PIKSEL10-ORNEK1", "PIKSEL10-ORNEK2"] }
    ]
  },

  // canavar.html — Şekerden Kaç! (dosya adı, paylaşılan linkler bozulmasın diye aynı kaldı)
  canavar: {
    kademeler: [
      { enAz: 800, oran: "%20", kodlar: ["SEKER20-ORNEK1", "SEKER20-ORNEK2"] },
      { enAz: 600, oran: "%15", kodlar: ["SEKER15-ORNEK1", "SEKER15-ORNEK2"] },
      { enAz: 400, oran: "%10", kodlar: ["SEKER10-ORNEK1", "SEKER10-ORNEK2"] }
    ]
  }
};
