export type ExploreGame = {
  id: string;
  name: string;
  line: string;
  category: "Strateji" | "Tahmin" | "Hafıza" | "Kelime";
  color: string;
  duration: number;
  stamp: string;
  summary: string;
  steps: string[];
  rules: string[];
  win: string;
};

export const exploreGames: ExploreGame[] = [
  {
    id: "auction",
    name: "Açık Artırma",
    line: "Küçük bütçe. Büyük futbol aklı.",
    category: "Strateji",
    color: "mint",
    duration: 5,
    stamp: "20 KREDİ · 5 YILDIZ",
    summary:
      "Aynı yıldız için iki teklif. 20 kredini akıllıca harca, beş kişilik kadronla rakibine fark at.",
    steps: [
      "İkiniz de 20 kredi ve boş bir kadroyla başlarsınız.",
      "Aynı rastgele futbolcu için teklif verin, yükseltin ya da çekilin.",
      "En yüksek teklif oyuncuyu kazanır; bedeli bütçeden düşer. İki kadro da dolana kadar devam edin.",
    ],
    rules: [
      "Bütçenden fazla teklif veremezsin. Sistem, boş kadro alanların için gereken minimum krediyi korur.",
      "Bir futbolcu yalnızca bir kadroda yer alır. Seçimler tekrar edilemez.",
      "Beş oyuncuya ulaşan yarışmacı yeni açık artırmalara katılamaz.",
    ],
    win: "Beş futbolcusunun toplam güç puanı daha yüksek olan oyuncu kazanır.",
  },
  {
    id: "who",
    name: "Ben Kimim?",
    line: "İpuçları açık. Kimliği gizli.",
    category: "Tahmin",
    color: "lilac",
    duration: 3,
    stamp: "AZ İPUCU · ÇOK PUAN",
    summary:
      "Milliyeti, mevkisi, kupaları… Her ipucu bir adım daha yaklaştırır. Yıldızı rakibinden önce tanı.",
    steps: [
      "İkiniz için de aynı gizli futbolcu belirlenir.",
      "Milliyet, mevki, ligler ve kariyer başarıları gibi ipuçları aynı anda açılır.",
      "İstediğin an ismi tahmin et. Doğru cevap bulunduğunda tur biter.",
    ],
    rules: [
      "İpuçları zordan kolaya ilerler.",
      "Yanlış tahminden sonra kısa bir bekleme süresi vardır.",
      "Daha az ipucuyla doğru bilmek daha fazla puan getirir.",
    ],
    win: "Birden fazla tahmin turu sonunda en fazla puanı toplayan oyuncu kazanır.",
  },
  {
    id: "draft",
    name: "Draft Savaşı",
    line: "Sen seçmezsen, rakibin seçer.",
    category: "Strateji",
    color: "peach",
    duration: 4,
    stamp: "SIRAYLA SEÇ · KADRONU KUR",
    summary:
      "Para yok. Mazeret yok. Ortak havuzdan sırayla seçim yap, mevkileri dengele, en güçlü kadroyu kur.",
    steps: [
      "İkiniz de boş bir kadroyla başlarsınız.",
      "Her tur sunulan rastgele futbolcular arasından sırayla seçim yapın.",
      "Seçilen oyuncu havuzdan çıkar. Her iki kadro tamamlanana kadar devam edin.",
    ],
    rules: [
      "Kredi veya bütçe sistemi yoktur. İki oyuncunun seçim hakkı eşittir.",
      "Seçim süresi sınırlıdır; seçilen futbolcu geri bırakılamaz ve rakip tarafından seçilemez.",
      "Yalnızca yıldızlara değil, mevki dengesine de dikkat et.",
    ],
    win: "Futbolcuların güç puanları ve varsa mevki uyumuyla hesaplanan kadro puanı daha yüksek olan kazanır.",
  },
  {
    id: "value",
    name: "Kim Daha Değerli?",
    line: "Yıldızları tanırsın. Ya değerlerini?",
    category: "Tahmin",
    color: "sky",
    duration: 2,
    stamp: "İKİ FUTBOLCU · TEK SEÇİM",
    summary: "İki yıldız, iki gizli piyasa değeri. Sence hangisinin bonservisi daha yüksek?",
    steps: [
      "İkinize de aynı iki futbolcunun ismi ve temel bilgileri gösterilir.",
      "Süre bitmeden daha değerli olduğunu düşündüğün futbolcuyu seç.",
      "İki seçim tamamlandığında piyasa değerleri açıklanır ve yeni tura geçilir.",
    ],
    rules: [
      "Rakibin seçimi cevaplar açıklanana kadar gizlidir.",
      "Her doğru cevap 1 puandır; yanlış cevap veya süresinde yanıt vermemek puan getirmez.",
      "Değerler aynı tarihli kaynağa dayanır. Eşit değerli futbolcular karşılaştırılmaz.",
    ],
    win: "En fazla doğru cevabı veren kazanır. Beraberlikte ek karşılaştırma turu oynanır.",
  },
  {
    id: "xox",
    name: "Futbol XOX",
    line: "Sadece bilme. Önünü de kes.",
    category: "Strateji",
    color: "butter",
    duration: 3,
    stamp: "3 × 3 · FUTBOL AKLI",
    summary:
      "Klasik XOX, futbol zekâsıyla buluştu. İki kritere uyan ismi söyle, kutuyu kap, rakibinin yolunu kes.",
    steps: [
      "Biriniz X, diğeriniz O olur. Satır ve sütunlarda futbol kriterleri yer alır.",
      "Sıran geldiğinde boş bir kutu seç ve her iki kritere uyan futbolcuyu yaz.",
      "Örneğin Barcelona × Brezilya için Neymar cevabı kutuyu kazandırır.",
    ],
    rules: [
      "Yanlış cevapta kutu boş kalır ve sıra rakibe geçer.",
      "Kazanılmış kutu veya aynı futbolcu tekrar kullanılamaz.",
      "Her hamlenin süresi sınırlıdır. Rakibin üçlü yapmasını engelleyebilirsin.",
    ],
    win: "Yatay, dikey veya çapraz üçlü yapan ilk oyuncu kazanır. Alan dolar ve üçlü oluşmazsa berabere biter.",
  },
  {
    id: "career",
    name: "Kariyer Yolu",
    line: "Takımları takip et. Efsaneyi bul.",
    category: "Hafıza",
    color: "mint",
    duration: 3,
    stamp: "BİR KARİYER · BİR GİZEM",
    summary:
      "Bir formadan diğerine uzanan bir hikâye. Yalnızca takım geçmişine bakarak gizli futbolcuyu bul.",
    steps: [
      "Aynı futbolcunun kariyer yolu ikinize de kronolojik olarak gösterilir.",
      "İlk takım görünür; zamanla sıradaki takımlar açılır.",
      "İstediğin aşamada futbolcunun ismini tahmin et.",
    ],
    rules: [
      "Futbolcunun ismi ve fotoğrafı doğru cevap bulunana kadar gizlidir.",
      "Genel ipuçları değil, yalnızca takım geçmişi gösterilir.",
      "Az takım bilgisiyle doğru bilmek daha fazla puan getirir. Yanlış cevap kısa bir beklemeye neden olur.",
    ],
    win: "Birden fazla kariyer turu sonunda toplam puanı daha yüksek olan kazanır.",
  },
  {
    id: "last",
    name: "Son Sözü Söyle",
    line: "İsimler biter. Rekabet bitmez.",
    category: "Hafıza",
    color: "peach",
    duration: 3,
    stamp: "SIRA SENDE · SÜRE DARALIYOR",
    summary:
      "Kategori belli. İsimler sırayla geliyor. Aklına yeni bir futbolcu gelmeyene kadar düello devam eder.",
    steps: [
      "Ortak bir kategori belirlenir: örneğin Dünya Kupası kazanan futbolcular.",
      "Sırayla kategoriye uygun bir futbolcu ismi söyleyin.",
      "Her geçerli isimden sonra sıra rakibe geçer.",
    ],
    rules: [
      "Önceki isimler görünür; söylenmiş bir isim tekrar kullanılamaz.",
      "Yanlış cevap veren veya süresi dolan oyuncu kaybeder.",
      "Her oyuncunun cevap süresi sınırlıdır.",
    ],
    win: "Geçerli son ismi söyleyip rakibini cevapsız bırakan oyuncu kazanır.",
  },
  {
    id: "missing",
    name: "Eksik 11",
    line: "O geceyi hatırlıyor musun?",
    category: "Hafıza",
    color: "sky",
    duration: 4,
    stamp: "TARİHİ MAÇ · EKSİK KADRO",
    summary:
      "Unutulmaz bir maç, eksik bir ilk 11. Saha üzerindeki gizli isimleri rakibinden önce tamamla.",
    steps: [
      "Gerçek bir maçın tarihi, takımları ve organizasyonu açıklanır.",
      "Bir takımın başlangıç kadrosu saha diziliminde, bazı isimleri gizli gösterilir.",
      "İkiniz de aynı boş pozisyonları isim tahminleriyle doldurmaya çalışırsınız.",
    ],
    rules: [
      "İsim, ilgili maçın gerçek başlangıç kadrosunda ve seçili pozisyonda olmalıdır. Sonradan giren oyuncular geçersizdir.",
      "Bir ismi ilk doğru bulan 1 puan alır; futbolcu iki oyuncu için de açılır.",
      "Gizlenen oyuncu sayısı zorluk seviyesine bağlıdır.",
    ],
    win: "Tüm eksikler tamamlandığında veya süre bittiğinde en çok doğru futbolcuyu bulan kazanır.",
  },
  {
    id: "closest",
    name: "En Yakın Kazanır",
    line: "Tam bilmesen de yakın ol.",
    category: "Tahmin",
    color: "lilac",
    duration: 3,
    stamp: "SAYIYI TAHMİN ET · FARKI KAPAT",
    summary:
      "Kaç gol, kaç maç, kaç milyon? Sayısal tahminini gir. Gerçeğe en çok yaklaşan puanı alır.",
    steps: [
      "İkinize de ölçü birimi açıkça belirtilmiş aynı sayısal soru sorulur.",
      "Süre içinde tahminini gir ve onayla. Rakibinin cevabı gizli kalır.",
      "İki cevap da tamamlanınca gerçek sayı ve her tahminin hata farkı açıklanır.",
    ],
    rules: [
      "Yalnızca sayısal cevap kabul edilir. Onaylanan tahmin değiştirilemez.",
      "Daha yakın olan 1 puan alır; hata farkları eşitse iki oyuncu da 1 puan kazanır.",
      "Süresinde cevap vermeyen oyuncu turu kaybeder.",
    ],
    win: "Belirlenen soru sayısı sonunda daha fazla puanı olan oyuncu kazanır.",
  },
  {
    id: "topten",
    name: "İlk 10",
    line: "Zirveyi herkes bilir. Ya onuncuyu?",
    category: "Hafıza",
    color: "butter",
    duration: 5,
    stamp: "10 GİZLİ İSİM · 55 PUAN",
    summary:
      "Gizli bir ilk 10 listesi. Alt sıraları hatırlayan daha çok kazanır. Kolay cevabı mı, yüksek puanı mı seçeceksin?",
    steps: [
      "İstatistiksel bir kategorinin 1’den 10’a kadar gizli listesi gösterilir.",
      "Sırayla listede olduğunu düşündüğünüz isimleri söyleyin. Sırasını bilmen gerekmez.",
      "Doğru isim kendi sırasına açılır ve sıra numarası kadar puan kazandırır.",
    ],
    rules: [
      "1. sıra 1, 10. sıra 10 puandır. Listede toplam 55 puan bulunur.",
      "Her tahminden sonra sıra değişir. Açılmış isim tekrar kullanılamaz; yanlış isim puan getirmez.",
      "Kimin hangi ismi bulduğu gösterilir. Sıralama doğrulanabilir istatistiklere ve belirli bir veri tarihine dayanır.",
    ],
    win: "Liste açıldığında veya süre dolduğunda en çok puanı olan kazanır. En fazla ismi bulmak, her zaman kazanmak değildir.",
  },
  {
    id: "letters",
    name: "Harf Düellosu",
    line: "Altı hak. Tek gizli yıldız.",
    category: "Kelime",
    color: "lilac",
    duration: 4,
    stamp: "6 TAHMİN · HARF HARF REKABET",
    summary:
      "Aynı gizli futbolcu, iki ayrı çözüm. Harflerin renklerini takip et, ismi daha az tahminde çöz.",
    steps: [
      "İkinize de aynı gizli futbolcu ismi veya soyadı verilir.",
      "Aynı harf sayısında geçerli bir futbolcu ismiyle tahmin yap.",
      "Yeşil doğru harf ve konum, sarı yanlış konum, gri bulunmayan harf demektir.",
    ],
    rules: [
      "Her oyuncunun 6 tahmin hakkı vardır. Önceki satırlar görünür kalır.",
      "Rakibinin kelimelerini ve harf ipuçlarını göremezsin; yalnızca tahmin sayısı ve genel ilerlemesi görünür.",
      "Tekrarlı harfler gerçek tekrar sayısına göre değerlendirilir. Özel karakterler ve farklı alfabeler tutarlı bir isim normalizasyonuyla işlenir.",
    ],
    win: "Daha az tahminde çözen kazanır; eşit tahminde daha hızlı çözen öne geçer. Yalnız biri çözerse o kazanır, ikisi de çözemezse berabere biter.",
  },
];
