// =========================================================================
//  MARMARAY TREN SİMÜLATÖRÜ — İNDİRME BAĞLANTISI VE SİTE AYARLARI
// =========================================================================
//
//  İndir butonuna basıldığında açılacak bağlantıyı değiştirmek için
//  sadece aşağıdaki `indirLinki` satırındaki tırnak içindeki adresi
//  güncelleyip dosyayı kaydedin.
//
//  Örnek:
//    indirLinki: "https://play.google.com/store/apps/details?id=com.ornek.marmaray",
//  veya:
//    indirLinki: "https://ornek.com/marmaray-v1.3.4.apk",
//
//  Bağlantı boş ("") bırakılırsa İndir butonuna basıldığında ziyaretçiye
//  bağlantının hazırlanmakta olduğunu söyleyen şık bir bilgi penceresi açılır.
// =========================================================================

window.OYUN_AYARLARI = {
  // İndir butonuna tıklandığında açılacak bağlantı (istediğiniz zaman değiştirin)
  indirLinki: "https://drive.google.com/drive/folders/13yM-fBWDlX_K-fYF6wyYJFOUw-CCA3WU?usp=sharing",

  // İndir butonlarının üzerinde görünecek yazı
  indirButonYazisi: "Oyunu İndir",

  // Üst çubuktaki kısa indirme butonu yazısı
  ustIndirButonYazisi: "İndir",

  // Sürüm etiketi (sitedeki tüm sürüm etiketleri otomatik güncellenir)
  surum: "v1.3.4",

  // İndirme kartındaki isteğe bağlı kısa bilgi satırı (boş bırakılabilir)
  platformNotu: "Güncel sürüm için aşağıdaki butondan bağlantıyı açabilirsiniz.",

  // İndirme bağlantısı yeni sekmede açılsın mı? (true = yeni sekme, false = aynı sekme)
  yeniSekmedeAc: true
};
