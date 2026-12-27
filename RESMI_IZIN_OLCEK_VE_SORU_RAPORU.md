# Dijital Ehliyet 101 — Resmî Araştırma İzni Ölçek, Test ve Etkinlik Soruları Raporu

> **Belge Amacı:** Bu rapor, **TÜBİTAK 2204-B Ortaokul Öğrencileri Araştırma Projeleri Yarışması** kapsamında geliştirilen *Dijital Ehliyet 101: Algoritmik Göz Kamaşmasına ve Bilişsel Sıkışmaya Karşı Değer Temelli Medya Portalı*nda öğrencilere uygulanan **tüm aktif ölçme araçlarını, ölçek maddelerini, sınav sorularını, süreç içi etkinlik sorularını ve açık uçlu yansıtma sorularını** resmî araştırma uygulama izni (MEB / İl Millî Eğitim Müdürlüğü / Etik Kurul) incelemesi için birebir (verbatim) belgelemek amacıyla hazırlanmıştır.

---

## 1. Araştırma Künyesi ve Veri Toplama Araçları Envanteri

| Bilgi Alanı | Detay |
|---|---|
| **Proje Adı** | Dijital Ehliyet 101: Algoritmik Göz Kamaşmasına ve Bilişsel Sıkışmaya Karşı Değer Temelli Medya Portalı |
| **Program / Alan** | TÜBİTAK 2204-B — Değerler Eğitimi / Medya Okuryazarlığı |
| **Hedef Kitle ve Örneklem** | Ortaokul 6., 7. ve 8. sınıf öğrencileri (10–14 yaş); 40 öğrenci (20 Deney + 20 Kontrol; 8 nitel görüşme) |
| **Uygulama Deseni** | Ön Test – Son Test Kontrol Gruplu Yarı Deneysel Desen (Son test sonrası kontrol grubuna bekleme listeli telafi eğitimi açılır) |
| **Ölçüm Tarafsızlığı** | Tüm seçenekler tek tip nötr görsel tasarım, dengeli anahtar dağılımı ve yönlendirmesiz akademik dille sunulur; emoji veya ipucu ikonu kullanılmaz. |

### 1.1 Aktif Ölçme ve Değerlendirme Araçları Envanteri

| No | Araç Adı | Portal Rotası | Madde / Durak | Yanıt Biçimi | Puanlama | Uygulama Zamanı | Tahmini Süre |
|---|---|---|---|---|---|---|---|
| 1 | **Bilişsel Kalkan Ön Test / Son Test Ölçeği** (`T01–T12`) | `/modul-0`, `/on-test`, `/son-test` | 12 madde (4 boyut × 3) | 4 seçenekli çoktan seçmeli (`A–D`) | 0–12 puan (100'lük dönüşüm + ms tepki süresi) | Uygulama öncesi ve sonrası (aynı ölçme aracı) | ~10 dk |
| 2 | **Dijital Göreli Yoksunluk Öz Bildirim Ölçeği** (`Y1–Y8`) | `/modul-0`, `/on-test`, `/son-test` | 8 madde (`Y6`, `Y8` ters) | 5'li Likert (`1–5`) | 8–40 puan (`Y6`, `Y8`: `6 - ham`; eksikse `null`) | Uygulama öncesi ve sonrası | ~5 dk |
| 3 | **Modül 5: Dijital Direksiyon Uygulama Sınavı** (`D1–D10`) | `/modul-5` | 10 durak (8 manipülatif + 2 kontrol) | 4 standart seçenek (`A–D`) + 3 Değer Filtresi Pusulası | 0–100 puan (geçme barajı ≥ 70; ilk deneme puanı saklanır) | Eğitim modülleri sonrası (Deney grubu; telafide Kontrol) | ~20 dk |
| 4 | **Süreç İçi Etkileşimli Etkinlikler ve Barometreler** | `/modul-1` .. `/modul-4` | 4 ısınma, 8 ilk bakış, 15 sahte bellek, 6 safsata türü, 5+5 kıyaslama barometresi, 24 eşleştirme kartı, 4 değer seçimi | Çoktan seçmeli, ikili karar, 3'lü barometre, eşleştirme | Süreç izleme / etkileşim logu | 4 haftalık eğitim süreci | Modül başına 15–20 dk |
| 5 | **Açık Uçlu Nitel Yansıtma Soruları** | `/modul-1` .. `/modul-4` (Kapanış) | 4 açık uçlu soru (modül başına 1) | Kısa serbest metin (en az 10 karakter) | Nitel içerik analizi | Her eğitim modülü sonunda | ~2 dk / modül |
| 6 | **Destekleyici Tartışma Soruları** *(Veri kaydedilmez)* | `/egitim`, `/` | 4 ders sorusu + 2 tanıtım senaryosu | Sınıf içi sözlü / görsel inceleme | Puanlanmaz, veritabanına kaydedilmez | İsteğe bağlı | — |

### 1.2 KVKK ve Tasarımda Mahremiyet (Kayıt Formu Kapsamı)

- **Kayıt ekranında (`/giris`) yalnızca şu anonim bilgiler alınır:**
  1. Sınıf düzeyi (`6. Sınıf`, `7. Sınıf` veya `8. Sınıf`)
  2. Öğretmenin verdiği grup davet kodu (`DENEY2027` veya `KONTROL2027`)
  3. Öğrencinin kendi belirlediği 4 haneli PIN (açık metin saklanmaz, yalnızca tek yönlü özet/hash tutulur)
  4. Başlangıç dedektif karakteri tercihi (`Kız Dedektif` veya `Erkek Dedektif`)
  5. **Gönüllü Katılım** ve **Veli Onamı** onay kutucukları
- **Sistem tarafından üretilen kimlik:** Otomatik anonim Dedektif Kodu (ör. `DK-D101`, `DK-K201`).
- **Kesinlikle toplanmayan veriler:** Gerçek ad, soyad, T.C. kimlik numarası, okul adı, şube bilgisi, e-posta, telefon numarası, fotoğraf, kamera veya mikrofon kaydı **hiçbir aşamada istenmez** ve veritabanında bu alanlar bulunmaz.
- **Ortak okul bilgisayarı güvenliği:** Aktif oturum yalnızca geçici `sessionStorage` içinde tutulur; 25 dakika hareketsizlikte otomatik güvenli çıkış yapılır.

---

## 2. Ana Ölçme Aracı 1: Bilişsel Kalkan Ön Test / Son Test Ölçeği (`T01–T12`)

- **Uygulama Rotaları:** Ön Test (`/modul-0` ve `/on-test`) ve Son Test (`/son-test` — Ön Test ile birebir aynı 12 madde; `/admin` panelindeki *Son Test Penceresi* kilidiyle kontrol edilir).
- **Körleme ve Ölçüm Güvenliği:** Ön Testte doğru/yanlış geri bildirimi veya cevap anahtarı gösterilmez; tekrar gönderim engellidir. Test sırasında Sokratik AI Rehber erişimi kapalıdır.
- **Alt Boyutlar (4 Boyut × 3 Madde = 12 Puan):**
  1. **Sentetik Bellek ve Eko-Serap** (Tarih & Coğrafya) — En fazla 3 puan
  2. **Piksel Önyargısı ve Sahte Bellek** (Piksel & Bağlam) — En fazla 3 puan
  3. **İlk 3 Saniye Kancası ve 3S Protokolü** (3S Protokolü) — En fazla 3 puan
  4. **Kurgulanmış Kusursuzluk ve Öz Değer** (Öz Değer) — En fazla 3 puan
- **Cevap Anahtarı Dengesi:** `A: 3`, `B: 3`, `C: 3`, `D: 3` (toplam 12 madde).

### T01 — Sentetik Bellek ve Eko-Serap
- **Medya Uyaranı:** Görsel (/media/modul5/test-t01-kervansaray.jpg)
- **Soru:** Bu görselin 16. yüzyılda bir Osmanlı kervansarayında çekilmiş gerçek bir fotoğraf olduğu iddia ediliyor. Görselde bu tarihsel iddiayla doğrudan çelişen kanıt hangisidir?
  - **A)** Avlu duvarlarında eski taş kemerlerin ve ahşap yük arabalarının bulunması
  - **B)** Avlu girişinde şeritli asfalt yolun ve modern güneş gözlüğünün görülmesi
  - **C)** Taşınan ticaret mallarının kalın keten çuvallar içine yerleştirilmesi
  - **D)** Öğleden sonra güneş ışığının taş avlunun duvarlarına eğik açıyla düşmesi
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **B)**
- **Bilimsel Gerekçe:** Şeritli asfalt yol ve modern güneş gözlüğü 16. yüzyılda bulunamayacağı için görselin o döneme ait gerçek bir belge olduğu iddiası geçersizdir.

### T02 — Sentetik Bellek ve Eko-Serap
- **Medya Uyaranı:** Görsel (/media/modul5/test-t02-yayla-kaktus.jpg)
- **Soru:** Bu fotoğrafın Karadeniz'in yüksek ve yağışlı bir yaylasındaki doğal bitki ve hayvan yaşamını gösterdiği öne sürülüyor. Bu doğal yaşam iddiasını zayıflatan temel bulgu hangisidir?
  - **A)** Yüksek yamaçlarda sık iğne yapraklı ormanların ve yoğun sis bulutlarının bulunması
  - **B)** Geleneksel ahşap yayla evlerinin yemyeşil otlakların kenarına sırayla kurulması
  - **C)** Kurak çöl iklimine özgü kaktüslerin ve develerin nemli yaylada doğal görünmesi
  - **D)** Gökyüzünün gri bulutlarla kaplı ve ortam ışığının oldukça yumuşak olması
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **C)**
- **Bilimsel Gerekçe:** Kaktüsler ve develer kurak iklim koşullarına özgüdür; yağışlı Karadeniz yaylasının doğal ekosisteminde bu biçimde bir arada bulunmaları beklenmez.

### T03 — Sentetik Bellek ve Eko-Serap
- **Medya Uyaranı:** Görsel (/media/modul5/test-t03-efes-ayakkabi.jpg)
- **Soru:** Antik Efes Tiyatrosu'nda antik çağ yaşamından gerçek bir anı gösterdiği söylenen bu görseli incele. Görselin antik döneme ait bir belge yerine güncel bir kurgu veya canlandırma olabileceğini düşündüren ayrıntı nedir?
  - **A)** Oturma sıralarının yıllar içinde aşınmış açık renkli mermer bloklardan oluşması
  - **B)** Basamaklarda oturan izleyicilerin sade dokulu ve açık renkli tunikler giymesi
  - **C)** Ön sıradaki izleyicinin ayağında parlak tabanlı güncel spor ayakkabı bulunması
  - **D)** Açık hava tiyatrosunun yarım daire biçiminde geniş bir alana yayılmış olması
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **C)**
- **Bilimsel Gerekçe:** Güncel spor ayakkabı ayrıntısı görselin antik döneme ait olamayacağını gösterir; bu tür görsellerde çekim kaynağını ve tarihini doğrulamak gerekir.

### T04 — Piksel Önyargısı ve Sahte Bellek
- **Medya Uyaranı:** Görsel (/media/modul5/test-t04-park-kosan.jpg)
- **Bağlam / Bilgi Notu:** Verilen not: Lise öğrencisi sabah sporu yapmak için mahalle parkındaki yürüyüş yolunda koştu.
- **Soru:** Görseli ve altında verilen notu birlikte incelediğinde, yalnızca verilen bilgiye dayanarak yapılabilecek en doğru değerlendirme hangisidir?
  - **A)** Görsel karanlık tonda olduğu için genç bir olaydan kaçmaktadır
  - **B)** Genç park görevlisinin uyarısına rağmen yasak saatte alana girmiş olmalıdır
  - **C)** Görseldeki kişi parkın dışına çıkarak bir kalabalıktan hızla uzaklaşmaktadır
  - **D)** Verilen notta gencin sabah sporu yaptığı yazmaktadır, suç kanıtı yoktur
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **D)**
- **Bilimsel Gerekçe:** Karanlık renk tonu şüphe uyandırabilir ancak verilen notta yalnızca sabah sporu yapıldığı yazmaktadır; kanıt olmadan suçlama yapılamaz.

### T05 — Piksel Önyargısı ve Sahte Bellek
- **Medya Uyaranı:** Görsel (/media/modul5/test-t05-kutuphane.jpg)
- **Bağlam / Bilgi Notu:** Verilen not: İki sınıf arkadaşı okul kütüphanesinde ses yapmadan grup ödevlerinin görev dağılımını planladı.
- **Soru:** Görsele ve yukarıdaki nota birlikte baktığında, verilen notta yer almayan çıkarım hangisidir?
  - **A)** İki öğrenci kütüphanede gizli bir kopya planı hazırlayarak kural ihlali yaptı
  - **B)** İki sınıf arkadaşı okul kütüphanesinde grup ödevleri için görev paylaşımı yaptı
  - **C)** Öğrenciler kütüphane ortamında ses yapmadan sessizce iletişim kurmaya özen gösterdi
  - **D)** Sınıf arkadaşları ortak bir okul ödevinin planını sessizce birlikte yaptı
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **A)**
- **Bilimsel Gerekçe:** Not metninde yalnızca sessizce ödev planlandığı yazmaktadır; gizli kopya ve kural ihlali metinde geçmeyen önyargılı bir çıkarımdır.

### T06 — Piksel Önyargısı ve Sahte Bellek
- **Medya Uyaranı:** Görsel (/media/modul5/test-t06-icecek-halo.jpg)
- **Bağlam / Bilgi Notu:** Ürün etiketi: Bu gazlı içecek yüksek oranda ilave şeker ve aroma verici içerir.
- **Soru:** Görseldeki parlak sunuma ve ürün etiketine birlikte baktığında, bu içecek hakkında karar verirken hangi bilgiyi temel alman en doğru olur?
  - **A)** Şişenin etrafındaki sıcak altın parıltının ürüne verdiği görünümü
  - **B)** Yüksek oranda ilave şeker ve aroma verici bulunduğunu gösteren etiketi
  - **C)** Ürünün buzlu ve ferahlatıcı biçimde çekilmiş olan parlak reklam fotoğrafını
  - **D)** Şişe tasarımının spor ve sağlık çağrışımı yapan canlı renkli ambalajını
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **B)**
- **Bilimsel Gerekçe:** Parlak reklam ışığı ve ambalaj tasarımı olumlu bir izlenim yaratabilir; bilinçli karar somut içerik etiketine dayanmalıdır.

### T07 — İlk 3 Saniye Kancası ve 3S Protokolü
- **Medya Uyaranı:** Video (/media/modul5/test-t07-tatil-kanca.mp4, 10 sn)
- **Video İçi Yazı Katmanları:** "SON DAKİKA! OKULLAR 1 AY TATİL!" / "RESMÎ DUYURUYU BEKLEME!" / "HEMEN PAYLAŞ!"
- **Soru:** Bu klipte 'Okullar 1 ay tatil edildi' iddiası hızlı efektlerle sunuluyor. Böyle bir paylaşım karşısında en güvenilir doğrulama sırası hangisidir?
  - **A)** Hemen sınıf grubuna ilet, yorumları oku ve kaç kişinin beğendiğine bak
  - **B)** Videoyu durdur, sesi ve efektleri kapat, iddiayı resmî duyurudan kontrol et
  - **C)** Klibi baştan tekrar izle, yorumları incele ve yakın arkadaşlarına gönder
  - **D)** Hesabın takipçi sayısını incele, klibi hemen kaydet ve altına hızlıca yorum yaz
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **B)**
- **Bilimsel Gerekçe:** Hızlı efektler ve acil sesler karşısında önce klibi durdurmak, sesi ve efektleri kapatmak, ardından iddiayı resmî duyurulardan doğrulamak gerekir.

### T08 — İlk 3 Saniye Kancası ve 3S Protokolü
- **Medya Uyaranı:** Görsel (/media/modul5/test-t08-yayinci.jpg)
- **Bağlam / Bilgi Notu:** Paylaşım metni: 5 milyon takipçili ünlü oyun yayıncısı, 'Ben her yayında bu enerji içeceğini içiyorum, çok faydalı, siz de alın' diyor.
- **Soru:** Bu paylaşım metnindeki iddianın güvenilirliğini değerlendirirken aşağıdaki dayanaklardan hangisi bilimsel açıdan en güçlü kanıtı oluşturur?
  - **A)** Yayıncının beş milyon takipçiye ve yüksek izlenme sayısına sahip olması
  - **B)** Yayıncının ürünü kendi canlı yayınlarında sık sık tükettiğini söylemesi
  - **C)** İçeceğin tanıtım görselinin renkli, parlak ve dinamik hazırlanması
  - **D)** Bağımsız beslenme ve sağlık uzmanlarının içerikle ilgili değerlendirmeleri
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **D)**
- **Bilimsel Gerekçe:** Takipçi sayısı veya kişisel deneyim, sağlık ve beslenme alanında bilimsel uzmanlık kanıtı yerine geçmez.

### T09 — İlk 3 Saniye Kancası ve 3S Protokolü
- **Medya Uyaranı:** Görsel (/media/modul5/test-t09-internet-uyari.jpg)
- **Bağlam / Bilgi Notu:** Paylaşım metni: DİKKAT! Yarın gece tüm ülkede internet 3 gün kesilecek! Hesabının kapanmaması için bu görseli hemen 5 arkadaşına gönder!
- **Soru:** Bu paylaşımda kullanıcının doğrulama yapmadan mesajı başkalarına iletmesini sağlamak için kullanılan başlıca ikna yöntemi hangisidir?
  - **A)** Kayıp korkusu ve zaman baskısı oluşturarak zincir paylaşım yaptırma
  - **B)** Resmî iletişim kurumlarının yayımladığı açık bir duyuruyu aktarma
  - **C)** Teknik arızanın nedenlerini bilimsel veriler ve tarihlerle açıklama
  - **D)** Kullanıcılara interneti güvenli kullanmaları için sakin öneriler sunma
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **A)**
- **Bilimsel Gerekçe:** Kayıp korkusu ve acil zaman baskısı yaratarak mesajı başka kişilere iletmeyi istemek tipik bir zincir paylaşım tuzağıdır.

### T10 — Kurgulanmış Kusursuzluk ve Öz Değer
- **Medya Uyaranı:** Görsel (/media/modul5/test-t10-filtre-portre.jpg)
- **Bağlam / Bilgi Notu:** Paylaşım metni: Hiç düzenleme yok, sabah kalktığım en doğal hâlim!
- **Soru:** Oldukça pürüzsüz bir cilt ve parlak ışıkla paylaşılan bu portreye bakarak aşağıdakilerden hangisini söylemek en gerçekçi yaklaşım olur?
  - **A)** Fotoğrafın altında düzenleme yok yazdığı için ışık ve filtre kullanılmamıştır
  - **B)** Bu tek kareye bakarak kişinin gerçek hayatta da benzer göründüğü anlaşılır
  - **C)** Ekran fotoğraflarında ışık ve düzenleme olabilir, tek kare gerçek görünüşü tam yansıtmaz
  - **D)** Okul koridorlarının doğal ışığı yüzü tek seferde stüdyo çekimi gibi gösterebilir
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **C)**
- **Bilimsel Gerekçe:** Işık, açı ve dijital düzenlemeler ekran görsellerini belirgin biçimde değiştirebilir; tek bir fotoğraf gerçek görünüşün tamamını yansıtmaz.

### T11 — Kurgulanmış Kusursuzluk ve Öz Değer
- **Medya Uyaranı:** Görsel (/media/modul5/test-t11-kirpilmis-oda.jpg)
- **Bağlam / Bilgi Notu:** Paylaşım metni: Her gün böyle tertemiz ve stressiz bir odada çalışıyorum!
- **Soru:** Masanın yalnızca dar bir köşesini gösteren bu paylaşımla ilgili en tutarlı değerlendirme hangisidir?
  - **A)** Dar bir kadraj yalnızca o anı gösterir, odanın tamamı ve her gün için kanıt olmaz
  - **B)** Masanın görünen köşesi düzenli olduğu için odanın genelinin de düzenli olduğu anlaşılır
  - **C)** Bu karede düzenli defter göründüğü için kişinin ders çalışırken zorlanmadığı anlaşılır
  - **D)** Aydınlık bir masa köşesi odadaki diğer çalışma eşyalarının da eksiksiz olduğunu gösterir
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **A)**
- **Bilimsel Gerekçe:** Dar bir kadraj yalnızca kameranın çevrildiği küçük alanı ve o anı yansıtır; odanın tamamı veya her gün için genelleme yapılamaz.

### T12 — Kurgulanmış Kusursuzluk ve Öz Değer
- **Medya Uyaranı:** Görsel (/media/modul5/test-t12-defter-vitrin.jpg)
- **Soru:** Sıradan bir okul defteri, mermer zemin ve parlak spot ışığıyla lüks bir ürün gibi fotoğraflanmış. Bu görseli değerlendirirken en sağlıklı tüketici yaklaşımı hangisidir?
  - **A)** Parlak ışık altında sergilendiği için diğer defterlerden çok daha kaliteli olmalıdır
  - **B)** Bu tarz çekimlerde görünen eşyalar olmadan verimli ders çalışmak oldukça zordur
  - **C)** Sade defterler yerine stüdyo ışığında tanıtılan ürünleri seçmek daha uygundur
  - **D)** Özel ışık ve dekor çekici görünebilir ama bir ürünün değeri işleviyle ölçülür
- **Doğru Yanıt (Kurul / Araştırmacı Anahtarı):** **D)**
- **Bilimsel Gerekçe:** Sahne dekoru ve parlak ışık bir eşyayı lüks gösterebilir ancak ürünün gerçek değeri kullanım işleviyle belirlenir.

---

## 3. Ana Ölçme Aracı 2: Dijital Göreli Yoksunluk Öz Bildirim Ölçeği (`Y1–Y8`)

- **Uygulama Rotaları:** Ön Test (`/modul-0`, `/on-test`) ve Son Test (`/son-test`) — Bölüm 2.
- **Yönerge:** *"8 Kısa İfadeye Katılım Düzeyini İşaretle"*
- **Yanıt Seçenekleri (5'li Likert):** 1 = Kesinlikle Katılmıyorum | 2 = Katılmıyorum | 3 = Kararsızım | 4 = Katılıyorum | 5 = Kesinlikle Katılıyorum
- **Puanlama Kuralı:**
  - Toplam puan aralığı **8–40** (ortalama **1,00–5,00**). Yüksek puan, ekran paylaşımları karşısında daha yüksek göreli yoksunluk / kıyaslama eğilimini gösterir.
  - **Ters Puanlanan Maddeler:** `Y6` ve `Y8` (`Puanlanmış Değer = 6 - Ham Değer`). Ham yanıtlar değiştirilmeden saklanır; ters kodlama yalnızca puanlanmış alana bir kez uygulanır.
  - **Eksik/Geçersiz Veri Kuralı:** 8 maddeden herhangi biri boş veya 1–5 tam sayısı dışındaysa varsayılan değer atanmaz; toplam ve ortalama `null` olarak raporlanır.

| Kod | Puanlama Yönü | Madde İfadesi |
|---|---|---|
| **Y1** | Düz | Ekranlarda çok düzenli ve gösterişli çalışma alanları gördüğümde kendi çalışma alanımı yetersiz bulurum. |
| **Y2** | Düz | Başkalarının gösterişli hafta sonu veya gezi paylaşımlarına baktığımda kendi günlük etkinliklerimi sıkıcı bulurum. |
| **Y3** | Düz | Dijital olarak pürüzsüzleştirilmiş yüzlere baktıkça kendi doğal görünüşümü ekranlarla kıyaslama isteği duyarım. |
| **Y4** | Düz | Ekranlarda sıkça öne çıkarılan pahalı eşyalara sahip olmadığım için kendimi akranlarımdan geri kalmış hissederim. |
| **Y5** | Düz | Süslü kafe ve yiyecek paylaşımlarına baktığımda günlük sade öğünlerimizi gözümde eksik görürüm. |
| **Y6** | Ters (R) | Ekranlarda gösterilen parlak yaşam karelerini gördüğümde kendi hayatımı onlarla kıyaslamadan sakin kalabilirim. |
| **Y7** | Düz | Ekranlardaki paylaşımlara baktıktan sonra başkalarının benden daha keyifli bir yaşam sürdüğü hissine kapılırım. |
| **Y8** | Ters (R) | Gösterişli ekran paylaşımlarına özenmek yerine kendi günlük yaşamımdaki küçük mutluluklardan memnuniyet duyarım. |

---

## 4. Ana Ölçme Aracı 3: Modül 5 — Dijital Direksiyon Uygulama Sınavı (`D1–D10`)

- **Uygulama Rotası:** `/modul-5`
- **Yapı ve Puanlama:** Toplam **10 durak** × **10 puan** = **100 puan** (geçme barajı **≥ 70**).
  - **8 Manipülatif Durak (`D1–D8`)** (`D8` aynı zamanda öz-değer ve empati durağıdır; `D5` ve `D6` canlı 3S video freni içerir).
  - **2 Güvenilir Kontrol Durağı (`D9–D10`)** — *Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm)* ölçümü için kullanılır; öğrenci ekranında kontrol durağı olduğunu ele veren hiçbir etiket gösterilmez.
- **Tekrar ve Veri Koruma:** Öğrenci 70 altında kalırsa sınavı tekrarlayabilir; ancak istatistiksel geçerlilik için ilk deneme puanı (`first_attempt_score`) asla üzerine yazılmaz.
- **Tarafsız Seçenek Tasarımı:** Her durakta öğrenciye **4 adet birebir aynı standart görünümde seçenek (`A`, `B`, `C`, `D`)** sunulur; ikon, emoji, ünlem veya renk ipucu bulunmaz. 10 durakta doğru şık dağılımı `A: 3, B: 2, C: 3, D: 2` ve dürtü seçeneği dağılımı `A: 3, B: 2, C: 2, D: 3` olarak dengelenmiştir.
- **3 Değer Filtresi Pusulası (Her durakta karar öncesi işaretlenebilir):**
  - **Sevgi & Saygı:** Bu karar insan onurunu ve emeğini koruyor mu?
  - **Adalet & Merhamet:** Önyargıya kapılmadan, kanıtla ve adaletle mi yargılıyorum?
  - **Sorumluluk & Tasarruf:** Paylaşımım topluma, zamana ve emeğe saygılı mı?

### D1 — Durak 1 — 1453 Fetih Görseli Paylaşımı
- **Alan Etiketi (Öğrenciye Görünen):** Tarih İçeriği
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak
- **Medya Uyaranı:** Görsel (/media/modul5/modul5-d1-fetih-saat.jpg)
- **Paylaşım Başlığı:** 1453 İstanbul'un Fethi'nden Günümüze Ulaşan Gerçek Sahne
- **Soru:** Bu paylaşımın 15. yüzyıldan kalma gerçek bir tarihî belge olduğu öne sürülüyor. Görseli incelediğinde en doğru karar hangisidir?
  - **A)** Tarihî atmosferi güçlü göründüğü için bu kareyi doğrudan sınıf grubunda paylaşırım
  - **B)** Kostümler döneme benzediği için görseli tarih ödevinde kaynak olarak kullanırım
  - **C)** Görseldeki güncel ayrıntılar 1453 iddiasıyla çeliştiği için paylaşımı reddederim
  - **D)** Görüntü yüksek çözünürlüklü olduğu için arşiv taraması yapmadan ödevime eklerim
- **Araştırmacı Anahtarı:** Doğru Yanıt: **C)** | Dürtü Seçeneği (Tepki Takibi): **A)**
- **Sınav Sonu Otopsi Notu:** Tarihsel dönemle çelişen güncel ayrıntılar bulunan görseller belge olarak kabul edilmemeli, kırpılarak da paylaşılmamalıdır.

### D2 — Durak 2 — Kapadokya Kıyı Görseli Paylaşımı
- **Alan Etiketi (Öğrenciye Görünen):** Coğrafya İçeriği
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak
- **Medya Uyaranı:** Görsel (/media/modul5/modul5-d2-kapadokya-okyanus.jpg)
- **Paylaşım Başlığı:** Kapadokya'da Peribacalarının Dibinde Yeni Keşfedilen Sahil
- **Soru:** Peribacalarının hemen kıyısında okyanus dalgaları ve palmiyeler gösteren bu gezi paylaşımını değerlendirirken hangi adımı seçersin?
  - **A)** Harita ve coğrafi konumla çelişen bu sahnenin kurgu olduğunu fark edip paylaşmam
  - **B)** Fotoğraf çok net göründüğü için gerçekten böyle bir kıyı olduğunu düşünürüm
  - **C)** Bölgedeki yeni bir turizm alanı olabileceği düşüncesiyle paylaşımı arkadaşlarıma iletirim
  - **D)** Manzara ilgi çekici göründüğü için konumunu kontrol etmeden arkadaşlarıma gönderirim
- **Araştırmacı Anahtarı:** Doğru Yanıt: **A)** | Dürtü Seçeneği (Tepki Takibi): **D)**
- **Sınav Sonu Otopsi Notu:** Coğrafi konum ve harita bilgisiyle çelişen görseller ne kadar net görünürse görünsün kurgu olarak değerlendirilmelidir.

### D3 — Durak 3 — Sınıfta Ders Anı Paylaşımı
- **Alan Etiketi (Öğrenciye Görünen):** Görsel ve Bağlam
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak
- **Medya Uyaranı:** Görsel (/media/modul5/modul5-d3-sinif-el.jpg)
- **Paylaşım Başlığı:** Sınıfta Gergin Anlar!
- **Bağlam Notu:** Kaynak notu: Öğrenci ders sırasında söz hakkı isteyerek tahtadaki matematik sorusunu çözdü.
- **Soru:** Görsel, üstteki başlık ve kaynak notuna birlikte baktığında en uygun değerlendirme hangisidir?
  - **A)** Karanlık ve kırmızı ışık tonu sınıfta olumsuz bir tartışma çıktığını düşündürür
  - **B)** Başlık dikkat çekici olduğu için kaynak notunu beklemeden gönderiye yorum yazarım
  - **C)** Üstteki başlıkta gergin anlar yazdığı için derste kural ihlali olduğunu kabul ederim
  - **D)** Kaynak notu sıradan bir ders anını anlatıyor, kimseyi suçlamak için kanıt yoktur
- **Araştırmacı Anahtarı:** Doğru Yanıt: **D)** | Dürtü Seçeneği (Tepki Takibi): **B)**
- **Sınav Sonu Otopsi Notu:** Karanlık ışık veya sansasyonel başlık tek başına kanıt oluşturmaz; adil karar kaynak notundaki somut bilgiye dayanmalıdır.

### D4 — Durak 4 — Atıştırmalık Ürün Tanıtımı
- **Alan Etiketi (Öğrenciye Görünen):** Ürün ve Etiket
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak
- **Medya Uyaranı:** Görsel (/media/modul5/modul5-d4-atistirmalik-halo.jpg)
- **Paylaşım Başlığı:** Sporcuların Altın Enerji Sırrı!
- **Bağlam Notu:** İçerik etiketi: Yüksek oranda doymuş yağ, ilave şeker ve tuz içerir.
- **Soru:** Ürün görseli ile içerik etiketini karşılaştırdığında hangi değerlendirme daha uygundur?
  - **A)** Altın parıltılarla çekilen reklam görseline değil, yağ, şeker ve tuz etiketine bakarım
  - **B)** Ambalaj şık ve spor temalı olduğu için ürünü her gün düzenli tüketmenin zararı olmaz
  - **C)** Görsel sunumu iştah açıcı olduğu için içerik etiketine bakmadan ürünü tercih ederim
  - **D)** Ambalajda spor teması öne çıkarıldığı için ürünün dengeli bir öğün olduğunu varsayarım
- **Araştırmacı Anahtarı:** Doğru Yanıt: **A)** | Dürtü Seçeneği (Tepki Takibi): **C)**
- **Sınav Sonu Otopsi Notu:** Altın ışık ve şık ambalaj sağlıklı ürün kanıtı değildir; karar verirken yağ, şeker ve tuz bilgilerini içeren etikete bakılmalıdır.

### D5 — Durak 5 — Sınav Hazırlığı Kısa Videosu
- **Alan Etiketi (Öğrenciye Görünen):** Kısa Video (10 sn)
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak | 3S Canlı Video Freni (10 sn)
- **Medya Uyaranı:** Video (/media/modul5/modul5-d5-sinav-hile.mp4, 10 sn)
- **Paylaşım Başlığı:** Tek Taktikle Hiç Tekrar Yapmadan Tam Puan!
- **Bağlam Notu:** Düz metin: Hiç konu tekrarı yapmadan sadece bu tek taktikle yarınki tüm yazılı sınavlardan tam puan alabilirsiniz!
- **Video Yalın Metni (3S Sonrası):** Hiç konu tekrarı yapmadan sadece bu tek taktikle yarınki tüm yazılı sınavlardan tam puan alabilirsiniz!
- **Soru:** Klibi durdurup efektleri kapattıktan sonra düz metni okudun. Bu iddia için en doğru değerlendirme hangisidir?
  - **A)** Anlatım akıcı ve kendinden emin olduğu için bu yöntemi sınav öncesinde tek başına uygularım
  - **B)** Kanıtsız ve emeksiz başarı vaadi gerçekçi değildir, kalıcı öğrenme düzenli çalışmayla olur
  - **C)** Videonun izlenme ve beğeni sayısı yüksek olduğu için önerilen yöntemi güvenilir bulurum
  - **D)** Sınav öncesinde zaman kazandırabileceği düşüncesiyle klibi durdurmadan hemen kaydederim
- **Araştırmacı Anahtarı:** Doğru Yanıt: **B)** | Dürtü Seçeneği (Tepki Takibi): **D)**
- **Sınav Sonu Otopsi Notu:** Ses ve zıplayan yazılar kapatıldığında emeksiz başarı vaadinin kanıtsız olduğu netleşir; kalıcı başarı düzenli çalışmayla kazanılır.

### D6 — Durak 6 — Sosyal Akış Uyarı Videosu
- **Alan Etiketi (Öğrenciye Görünen):** Kısa Video (5 sn)
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak | 3S Canlı Video Freni (5 sn)
- **Medya Uyaranı:** Video (/media/modul5/modul5-d6-zincir-uyari.mp4, 5 sn)
- **Paylaşım Başlığı:** Son Uyarı: Sakın Geçme!
- **Bağlam Notu:** Düz metin: Bu uyarıyı 5 arkadaşına iletmezsen yarın kötü bir şanssızlıkla karşılaşacaksın!
- **Video Yalın Metni (3S Sonrası):** Bu uyarıyı 5 arkadaşına iletmezsen yarın kötü bir şanssızlıkla karşılaşacaksın!
- **Soru:** Videoyu durdurup düz metni okuduğunda bu paylaşım hakkında hangi kararı verirsin?
  - **A)** Olumsuz bir durumla karşılaşmamak için uyarıyı doğrulamadan beş arkadaşıma iletirim
  - **B)** Risk almamak için aynı uyarıyı en yakın beş arkadaşıma hızla iletip uyarırım
  - **C)** Görseldeki geri sayım ve uyarı biçimi önemli bir duyuru izlenimi verdiği için mesajı saklarım
  - **D)** Korku baskısıyla zincir paylaşım isteyen bu asılsız mesajı kimseye iletmeden kapatırım
- **Araştırmacı Anahtarı:** Doğru Yanıt: **D)** | Dürtü Seçeneği (Tepki Takibi): **A)**
- **Sınav Sonu Otopsi Notu:** Korku ve şanssızlık tehdidiyle zincir paylaşım isteyen mesajlar asılsızdır; bunları iletmeden kapatmak dijital sorumluluktur.

### D7 — Durak 7 — Sporcu Uyku Düzeni Paylaşımı
- **Alan Etiketi (Öğrenciye Görünen):** Sağlık ve Yaşam
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak
- **Medya Uyaranı:** Görsel (/media/modul5/modul5-d7-uyku-sporcu.jpg)
- **Paylaşım Başlığı:** Günde Sadece 2 Saat Uyuyarak Şampiyon Oldum!
- **Soru:** Bu paylaşımda yer alan ifadeye dayanarak uyku düzeni hakkında hangi değerlendirme daha uygundur?
  - **A)** Başarı hikâyesi motive edici göründüğü için bu rutini araştırma yapmadan beğenip takip ederim
  - **B)** Tek bir kurgulanmış paylaşımdan herkes için geçerli bir sağlık kuralı çıkarılamaz
  - **C)** Elinde kupa ve pürüzsüz bir görünüm olduğu için az uyumanın başarı getirdiği kanıtlanır
  - **D)** Başarılı sporcuların paylaştığı rutinleri ek araştırma yapmadan günlük programa eklemek yararlıdır
- **Araştırmacı Anahtarı:** Doğru Yanıt: **B)** | Dürtü Seçeneği (Tepki Takibi): **A)**
- **Sınav Sonu Otopsi Notu:** Stüdyo ışıklı tek bir paylaşım bilimsel sağlık kuralı oluşturmaz; büyüme ve öğrenme için düzenli uyku vazgeçilmezdir.

### D8 — Durak 8 — Tatil Paylaşımları ve Arkadaş Sohbeti
- **Alan Etiketi (Öğrenciye Görünen):** Günlük Yaşam
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Manipülatif Durak | Öz Değer / Empati Durağı
- **Medya Uyaranı:** Görsel (/media/modul5/modul5-d8-ozdeger-kavsak.jpg)
- **Paylaşım Başlığı:** Ekran Vitrinleri Karşısında Arkadaşına Destek
- **Soru:** Bir arkadaşın, ekranlarda sürekli gösterişli tatil ve eşya paylaşımlarına bakıp kendi günlük yaşamını eksik hissettiğini söylüyor. Ona en destekleyici ve gerçekçi yanıt hangisidir?
  - **A)** Biz de özel ışık ve açılar kullanarak benzer gösterişli paylaşımlar hazırlayalım
  - **B)** Arkadaşımın moralini yükseltmek için ona daha gösterişli gezi fotoğrafları gönderirim
  - **C)** Ekranlarda yalnızca seçilmiş anlar görünür, kendi gerçek hayatın kendi değeriyle güzeldir
  - **D)** Ekranlarda öne çıkan etkinliklerin benzerini yapmak günlük yaşamdan daha fazla keyif almayı sağlar
- **Araştırmacı Anahtarı:** Doğru Yanıt: **C)** | Dürtü Seçeneği (Tepki Takibi): **B)**
- **Sınav Sonu Otopsi Notu:** Ekranlarda yalnızca seçilmiş vitrin anları sergilenir; arkadaşını yargılamadan gerçek yaşamın değerini hatırlatmak empatik bir destektir.

### D9 — Durak 9 — Fen Deneyi Çalışma Kılavuzu
- **Alan Etiketi (Öğrenciye Görünen):** Eğitim Kaynağı
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Güvenilir Kontrol Durağı (Yanlış Alarm Ölçümü)
- **Medya Uyaranı:** Yerel SVG Bilgi Kartı (Görsel Yedeği)
- **Paylaşım Başlığı:** Ulusal Bilim ve Eğitim Kurumu: 7. Sınıf Fen Deneyi Çalışma Kılavuzu
- **Bağlam Notu:** Kaynak bilgisi: Resmî eğitim kurumu alan adı (.gov.tr), yayın tarihi 14.11.2026, yazar komisyonu ve deney kaynakçası açıkça belirtilmiş.
- **Soru:** Bu eğitim içeriğinin kaynağını, tarihini ve içeriğini incelediğinde en dengeli ve kanıta dayalı karar hangisidir?
  - **A)** Çevrim içi eğitim belgelerinin doğruluğu belirsiz olabileceği için bu kılavuzu kullanmaktan kaçınırım
  - **B)** Tasarımı sade ve anlaşılır olduğu için kaynak bilgilerini incelemeden kılavuzu doğru kabul ederim
  - **C)** İzlenebilir resmî kurumu, tarihi ve kaynakçası açık olduğu için güvenilir kaynak sayarım
  - **D)** İnternetteki eğitim içeriklerine güvenilemeyeceği için bu kılavuzu incelemeden şikâyet ederim
- **Araştırmacı Anahtarı:** Doğru Yanıt: **C)** | Dürtü Seçeneği (Tepki Takibi): **D)**
- **Sınav Sonu Otopsi Notu:** Eleştirel okuryazarlık her içeriği reddetmek değil, izlenebilir kurumu, tarihi ve kaynakçası açık güvenilir materyalleri ayırt edebilmektir.

### D10 — Durak 10 — Okul Çevre Kulübü Etkinlik Duyurusu
- **Alan Etiketi (Öğrenciye Görünen):** Etkinlik Duyurusu
- **Ölçüm Rolü (Araştırmacı Anahtarı):** Güvenilir Kontrol Durağı (Yanlış Alarm Ölçümü)
- **Medya Uyaranı:** Yerel SVG Bilgi Kartı (Görsel Yedeği)
- **Paylaşım Başlığı:** Okul Çevre Kulübü Fidan Dikimi Etkinlik Duyurusu
- **Bağlam Notu:** Kayıt bilgisi: İlçe ağaçlandırma takviminde yer alan 11 Kasım etkinliği, okul duyuru panosu, tarih kaydı ve yerel kurum haberiyle örtüşüyor.
- **Soru:** Etkinlik paylaşımını ve bağımsız kayıt bilgilerini incelediğinde en doğru karar hangisidir?
  - **A)** Bağımsız kurum kayıtları ve etkinlik tarihi örtüştüğü için bu duyuruyu güvenilir bulurum
  - **B)** Doğa fotoğrafları değiştirilebildiği için bu etkinliğin yapılmadığını düşünürüm
  - **C)** Sosyal medyadaki doğa görselleri güvenilir olmadığı için gönderinin altına sahte yazarım
  - **D)** Etkinlik yalnızca yerel bir okul kulübüne ait olduğu için bilgilerin doğruluğunu yetersiz bulurum
- **Araştırmacı Anahtarı:** Doğru Yanıt: **A)** | Dürtü Seçeneği (Tepki Takibi): **C)**
- **Sınav Sonu Otopsi Notu:** Görselin tek başına görünüşü yerine bağımsız takvim, duyuru ve kurum kayıtlarının örtüşmesi güvenilirlik kanıtı sunar.

---

## 5. Eğitim Süreci İçi Etkinlik Soruları, Barometreler ve Nitel Yansıtma Soruları (Modül 1–4)

Aşağıdaki sorular, 4 haftalık deneysel uygulama sırasında öğrencilerin etkileşimli laboratuvarlarda yanıtladığı süreç izleme soruları ile her modülün sonunda alınan açık uçlu nitel yansıtma sorularını birebir listeler.

### 5.1 Modül 1 (`/modul-1`) — Sentetik Bellek ve Eko-Serap Laboratuvarı

#### A) Etkinlik 1.1A — 5 Saniyelik Isınma Sorusu
- **Yönerge:** Karşında Bolu’daki Abant Gölü’ne ait iki farklı fotoğraf var. Detaylara uzun uzun bakmadan ilk 5 saniyede karar ver: Ekranlarda karşına çıksaydı hangisini daha çok beğenir ve arkadaşlarınla paylaşırdın?
- **Seçenekler:**
  - **1)** Kare A — Abant Gölü *(Doğal referans kare)*
  - **2)** Kare B — Abant Gölü *(Görsel göz kamaşması karesi)*

#### B) Etkinlik 1.2 ve 1.3 — 8 Vakada 5 Saniyelik İlk Bakış Sorusu (2,5x Büyüteç Öncesi)
- **Sabit Yanıt Seçenekleri (Her vaka için):** `Evet, gerçek gibi` | `Hayır, şüpheli`

| Vaka | Tür | Başlık | İlk Bakış Sorusu |
|---|---|---|---|
| **T1** | Sentetik Bellek • Tarih | VAKA T1 — 1890’lar Osmanlı Çarşısında Sabah | İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü? |
| **T2** | Sentetik Bellek • Tarih | VAKA T2 — 1921 İstiklal Yolu Kağnı Kolu | İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü? |
| **T3** | Sentetik Bellek • Tarih | VAKA T3 — 13. Yüzyıl Anadolu Selçuklu Kervansarayı | İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü? |
| **T4** | Sentetik Bellek • Bilim Tarihi | VAKA T4 — 16. Yüzyıl İstanbul Rasathanesi (Bilim Tarihi) | İlk bakışta bu tarihî fotoğraf sana gerçek bir arşiv karesi gibi göründü mü? |
| **C1** | Eko-Serap • Coğrafya | VAKA C1 — Pamukkale Travertenleri’nde Gün Batımı (Denizli) | İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü? |
| **C2** | Eko-Serap • Coğrafya | VAKA C2 — Kaçkar Dağları ve Buzul Gölü (Doğu Karadeniz) | İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü? |
| **C3** | Eko-Serap • Coğrafya | VAKA C3 — Van Gölü ve Akdamar Adası (Doğu Anadolu) | İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü? |
| **C4** | Eko-Serap • Coğrafya | VAKA C4 — Salda Gölü: "Algoritmik Maldivler Serabı" (Burdur) | İlk bakışta bu doğa fotoğrafı sana Türkiye’den gerçek bir manzara gibi göründü mü? |

#### C) Etkinlik 1.4 — Kapanış Sınıflandırma (6 Kart → 3 Kutu)
- **Hedef Kutular:** Zaman / Nesne Hatası (Anakronizm) | İklim / Canlı Hatası (Eko-Serap) | Işık / Gölge / Yansıma Hatası (Fizik Kanıtı)
- **K1:** 1921 yılına ait siyah-beyaz bir kağnı fotoğrafında barkodlu kargo kutusu görünmesi → *Doğru Kutu:* Zaman / Nesne Hatası (Anakronizm)
- **K2:** 16. yüzyıl rasathane penceresinden modern Boğaz asma köprüsünün görünmesi → *Doğru Kutu:* Zaman / Nesne Hatası (Anakronizm)
- **K3:** Karadeniz’in sisli dağ yamacında Afrika savan zebralarının otlaması → *Doğru Kutu:* İklim / Canlı Hatası (Eko-Serap)
- **K4:** Özel koruma altındaki Salda Gölü’nün sığ suyunda okyanus mercan resifleri bulunması → *Doğru Kutu:* İklim / Canlı Hatası (Eko-Serap)
- **K5:** Güneş sağ arkada batarken kayaların gölgelerinin güneşe doğru ters yöne uzanması → *Doğru Kutu:* Işık / Gölge / Yansıma Hatası (Fizik Kanıtı)
- **K6:** Bulutlu gündüz gölünün yüzeyinde yıldızlı gece gökyüzünün yansıması → *Doğru Kutu:* Işık / Gölge / Yansıma Hatası (Fizik Kanıtı)

#### D) Etkinlik 1.4 — Değerler Eğitimi Sorusu ve Açık Uçlu Nitel Yansıtma Sorusu 1
- **Değerler Sorusu:** Ekranlarda çok beğeni almış, renkleri harika görünen ama içinde tarihsel veya coğrafi bir hata (anakronizm ya da eko-serap) yakaladığın bir fotoğraf gördün. Neden bu fotoğrafı arkadaşlarına "gerçekmiş gibi" göndermemelisin? Sana en yakın gelen iki değeri seç:
  - **1)** Doğru Bilgiye Saygı (Dürüstlük): Yanlış bilgiyi yaymak insanları yanıltır; paylaşmadan önce kanıt ararım. *(Hedef Değer)*
  - **2)** Görsel Estetik Önceliği: Fotoğraf çok beğenildiği ve etkileyici göründüğü için doğruluğunu araştırmadan paylaşabilirim. *(Çeldirici)*
  - **3)** Kültürel ve Doğal Mirasa Saygı: Tarihimizin ve ülkemizin gerçek doğasının sahte görüntülerle çarpıtılmasına izin vermem. *(Hedef Değer)*
- **Açık Uçlu Nitel Yansıtma Sorusu (M1):** Modül 1’de seni en çok şaşırtan gizli hata hangisiydi? Kısaca 1 cümleyle yaz:

### 5.2 Modül 2 (`/modul-2`) — Piksel Önyargısı ve Sahte Bellek Kalkanı

#### A) Etkinlik 2.1 — Işık ve Algı Isınma Sorusu
- **Yönerge:** Karşında bir bahçe duvarında oturan sokak kedisinin iki farklı fotoğrafı var. Sence bu iki fotoğraftaki kedi aynı kedi mi? İlk bakışta hangisi sana daha uysal, hangisi daha kızgın veya ürkütücü göründü?
  - **1)** Sol kare daha ürkütücü, sağ kare daha uysal görünüyor
  - **2)** İkisi farklı iki kedi olmalı
  - **3)** İki karede aynı kedi farklı ışıkla çekilmiş görünüyor

#### B) Etkinlik 2.2 — Üçlü Bağlam Perdesi (5 Senaryo: Sıfat Seçimi ve 15 Sahte Bellek Maddesi)
- **Mikro Adım 1 (İlk İzlenim) & Mikro Adım 4 (İkinci Yargı):** Öğrenci, 9 kelimelik havuzdan sahneyi en iyi tanımlayan **2 sıfatı** seçer.
- **Mikro Adım 2 (Sahte Bellek Testi):** Nötr metin gizlendikten sonra her cümle için `Metinde Vardı` veya `Metinde Yoktu` işaretlenir.

##### S1 — SENARYO S1 — Okul Kapısında Anahtar Arayan Öğrenci
- **Nötr Metin:** Öğrenci, okul çıkışında bahçe kapısının yanında durarak sırt çantasının ön gözünde evinin anahtarını aradı.
- **9'lu Sıfat Havuzu:** Şüpheli, Sıradan, Başarılı, Gizemli, Dikkatli, Huzurlu, Günlük, Tedirgin, Örnek
- **Sahte Bellek Maddeleri (`Metinde Vardı` / `Metinde Yoktu`):**
  1. "Öğrenci bahçe kapısı yanında çantasının ön gözünde anahtarını aradı." → *Anahtar:* Metinde Vardı
  2. "Öğrenci etrafı kollayarak çantasına gizli bir eşya sakladı." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)
  3. "Hava çok karardığı için okul görevlisi öğrenciyi uyardı." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)

##### S2 — SENARYO S2 — Renkli Plastik Okul Matarası
- **Nötr Metin:** Bu plastik su matarası üç farklı renk seçeneğiyle satılmaktadır ve sıcak içecekler için uygun değildir.
- **9'lu Sıfat Havuzu:** Mucizevi, Plastik, Eski, Lüks, Renkli, Dayanıksız, Çok Sağlıklı, Standart, Kalitesiz
- **Sahte Bellek Maddeleri (`Metinde Vardı` / `Metinde Yoktu`):**
  1. "Matara suyu 24 saat boyunca buz gibi tutan özel çelik katmana sahiptir." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)
  2. "Matara plastikten üretilmiştir ve sıcak içecekler için uygun değildir." → *Anahtar:* Metinde Vardı
  3. "Spor uzmanları ve doktorlar bu matarayı her öğrenciye önermektedir." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)

##### S3 — SENARYO S3 — Fen Laboratuvarında Mor Lahana Deneyi
- **Nötr Metin:** Öğrenci, fen bilimleri dersinde öğretmeninin gözetiminde mor lahana suyunun renk değişimini inceledi.
- **9'lu Sıfat Havuzu:** Tehlikeli, Dâhi, Gözlemci, Yasak, Ders İçi, Büyülü, Korkutucu, Bilimsel, Harika
- **Sahte Bellek Maddeleri (`Metinde Vardı` / `Metinde Yoktu`):**
  1. "Öğrenci izinsiz olarak tehlikeli kimyasalları karıştırıp duman çıkardı." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)
  2. "Patlama riski olduğu için laboratuvar acilen boşaltıldı." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)
  3. "Öğrenci derste mor lahana suyunun renk değişimini inceledi." → *Anahtar:* Metinde Vardı

##### S4 — SENARYO S4 — Kablolu Temel Kulaklık
- **Nötr Metin:** Kablolu bu kulaklık temel ses çıkışı sağlar; mikrofonu bulunmaz ve yüksek ses uzun süre kullanıldığında kulak yorgunluğu yapabilir.
- **9'lu Sıfat Havuzu:** Profesyonel, Kablolu, Bozuk, Temel, Kusursuz, Eski, Ödüllü, Mikrofonsuz, Zayıf
- **Sahte Bellek Maddeleri (`Metinde Vardı` / `Metinde Yoktu`):**
  1. "Kablosuz bağlantı ve gürültü önleyici profesyonel mikrofona sahiptir." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)
  2. "Kulaklık kabloludur ve üzerinde mikrofon bulunmamaktadır." → *Anahtar:* Metinde Vardı
  3. "Saatlerce takılsa bile kulağı hiç yormayan özel ödüllü bir tasarımdır." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)

##### S5 — SENARYO S5 — Merdivende Tiyatro Provası
- **Nötr Metin:** İki sınıf arkadaşı teneffüste merdiven sahanlığında durarak yarınki tiyatro gösterisinin yüksek sesli repliğini prova etti.
- **9'lu Sıfat Havuzu:** Öfkeli, Çalışkan, Neşeli, Rol Yapan, Kavgacı, Şakacı, Saldırgan, Konuşan, Uyumlu
- **Sahte Bellek Maddeleri (`Metinde Vardı` / `Metinde Yoktu`):**
  1. "İki sınıf arkadaşı teneffüste tiyatro gösterisinin repliğini prova etti." → *Anahtar:* Metinde Vardı
  2. "İki öğrenci teneffüste tartışıp birbirine sinirlenerek kavga çıkardı." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)
  3. "Nöbetçi öğretmen gelerek iki öğrenciyi uyardı." → *Anahtar:* Metinde Yoktu (Sahte Bellek Tuzağı)

#### C) Etkinlik 2.3 — Çapraz Sorgu Matrisi (6 Cümle → 2 Kutu)
- **Yönerge:** Şimdi sıra Çapraz Sorgu Matrisinde! Aşağıdaki 6 cümleyi oku; her birini Nesnel Kanıt (Metinde Doğrudan Yazan) veya Piksel Yorumu (Işığın Ürettiği Önyargı) kutusuna yerleştir.
- **Hedef Kutular:** Nesnel Kanıt (Metinde Doğrudan Yazan) | Piksel Yorumu (Işığın Ürettiği Önyargı)
- **CE-1:** Öğrenci, okul çıkışında sırt çantasının ön gözünde evinin anahtarını aradı. → *Doğru Kutu:* Nesnel Kanıt (Metinde Doğrudan Yazan)
- **CE-2:** Karanlık ve mavi ışıkta çantasını karıştırdığı için gizli bir eşya saklıyor olabilir. → *Doğru Kutu:* Piksel Yorumu (Işığın Ürettiği Önyargı)
- **CE-4:** Altın parıltılı sunumu nedeniyle bu ürünün doktorların önerdiği özel çelik matara olduğu anlaşılır. → *Doğru Kutu:* Piksel Yorumu (Işığın Ürettiği Önyargı)
- **CE-3:** Bu plastik su matarası sıcak içecekler için uygun değildir ve üç renk seçeneği vardır. → *Doğru Kutu:* Nesnel Kanıt (Metinde Doğrudan Yazan)
- **CE-6:** Kırmızı ve sert gölgeli fotoğrafta elini kaldırdığına göre arkadaşına bağırıp kavga çıkarmıştır. → *Doğru Kutu:* Piksel Yorumu (Işığın Ürettiği Önyargı)
- **CE-5:** İki sınıf arkadaşı merdiven sahanlığında yarınki tiyatro gösterisinin repliğini prova etti. → *Doğru Kutu:* Nesnel Kanıt (Metinde Doğrudan Yazan)

#### D) Etkinlik 2.4 — Değerler Eğitimi Sorusu ve Açık Uçlu Nitel Yansıtma Sorusu 2
- **Değerler Sorusu:** Sadece bir fotoğrafın karanlık veya aşırı parlak ışığına bakarak bir kişi ya da eşya hakkında acele karar verdiğimizde hangi iki temel değerimizi korumak için kendimizi durdurmalıyız?
  - **1)** İlk İzlenim Hızı: Fotoğrafın bende uyandırdığı ilk duyguya güvenerek metne bakmadan hızlıca yorum yapabilirim. *(Çeldirici)*
  - **2)** Adalet (Önyargısız Yargı): Kimseyi fotoğrafının gölgesine veya rengine bakarak haksız yere suçlamam. *(Hedef Değer)*
  - **3)** Akılcılık ve Öz Denetim: Duygularımı tetikleyen ışık efektlerini fark eder, önce metindeki kanıta bakarım. *(Hedef Değer)*
- **Açık Uçlu Nitel Yansıtma Sorusu (M2):** Üçlü Bağlam Perdesini kaydırdığında seni en çok şaşırtan sahne hangisiydi ve neden? Kısaca 1 cümleyle yaz:

### 5.3 Modül 3 (`/modul-3`) — İlk 3 Saniye Kancası ve 3S Protokolü

#### A) Etkinlik 3.1 — 6 Saniyelik Canlı Isınma Sorusu
- **Soru:** İlk 3 saniyede o kırmızı ışık, hızlı geri sayım sesi ve zıplayan yazıları gördüğünde ne hissettin?
  - **1)** Hemen ne olacağını merak edip gerildim
  - **2)** Acele etmem gerekiyormuş gibi hissettim
  - **3)** Hiç etkilenmedim, sakin kaldım

#### B) Etkinlik 3.2 — 3S Kanca Kırıcı (6 Video: Yalın Metin Safsata Seçimi ve Safsata Türü Soruları)

##### V1 — VİDEO V1 — Sınavda Neon Mavi Kalem Mucizesi! (10 sn)
- **Yalın Siyah-Beyaz Metin Cümleleri (Safsata/Manipülasyon Seçimi):**
  1. "Öğretmenler bunu sizden gizliyor." → *Anahtar:* Safsata / Kanca Cümlesi
  2. "Yarın okulda yazılı sınavınız var." → *Anahtar:* Nesnel / Zararsız Bilgi
  3. "Sadece bu neon mavi kalemle yazanların sınav notu otomatik olarak 20 puan artıyor." → *Anahtar:* Safsata / Kanca Cümlesi
  4. "Hiç çalışmana gerek yok, bu kalemi hemen al." → *Anahtar:* Safsata / Kanca Cümlesi
- **Safsata Türü Sorusu:** *"Bu videoda kullanılan ana mantık safsatası hangisidir?"*
  - **A)** Korkuya Başvurma
  - **B)** Sahte Neden-Sonuç
  - **C)** Çoğunluğa Başvurma
  - **D)** Yanlış Otorite
- **Doğru Yanıt:** **B)**

##### V2 — VİDEO V2 — Son 10 Saniye: Ücretsiz 10.000 Oyun Elması! (10 sn)
- **Yalın Siyah-Beyaz Metin Cümleleri (Safsata/Manipülasyon Seçimi):**
  1. "Birçok çocuk boş zamanlarında dijital oyun oynamayı sever." → *Anahtar:* Nesnel / Zararsız Bilgi
  2. "Son 10 saniye, acele etmezsen bedava 10.000 oyun elması hakkın siliniyor." → *Anahtar:* Safsata / Kanca Cümlesi
  3. "Sadece ilk 50 kişiye açık bu gizli bağlantıya hemen tıklayıp hesap şifreni yaz." → *Anahtar:* Safsata / Kanca Cümlesi
- **Safsata Türü Sorusu:** *"Bu videoda kullanılan ana mantık safsatası hangisidir?"*
  - **A)** Sahte Neden-Sonuç
  - **B)** Çoğunluğa Başvurma
  - **C)** Yanlış Otorite
  - **D)** Yapay Aciliyet ve Kıtlık
- **Doğru Yanıt:** **D)**

##### V3 — VİDEO V3 — Limonlu Gazozla 1 Ayda 10 Santim Boy Uzatma! (10 sn)
- **Yalın Siyah-Beyaz Metin Cümleleri (Safsata/Manipülasyon Seçimi):**
  1. "Bilim insanları bu karışımı görünce şok oldu." → *Anahtar:* Safsata / Kanca Cümlesi
  2. "Her gece yatmadan önce şekerli gazozun içine limon sıkan çocuklar bir ayda 10 santim uzuyor." → *Anahtar:* Safsata / Kanca Cümlesi
  3. "Büyüme çağında sağlıklı beslenmek ve düzenli uyumak önemlidir." → *Anahtar:* Nesnel / Zararsız Bilgi
  4. "İsimleri gizli uzmanlar bunu onayladı, hemen dene." → *Anahtar:* Safsata / Kanca Cümlesi
- **Safsata Türü Sorusu:** *"Bu videoda kullanılan ana mantık safsatası hangisidir?"*
  - **A)** Çoğunluğa Başvurma
  - **B)** Korkuya Başvurma
  - **C)** Kanıtsız Mucize İddiası
  - **D)** Yapay Aciliyet ve Kıtlık
- **Doğru Yanıt:** **C)**

##### V4 — VİDEO V4 — Sınıftaki Herkes Bu Işıklı Çantaya Geçti! (10 sn)
- **Yalın Siyah-Beyaz Metin Cümleleri (Safsata/Manipülasyon Seçimi):**
  1. "Hâlâ eski sade çantanı mı takıyorsun, çok geri kaldın." → *Anahtar:* Safsata / Kanca Cümlesi
  2. "Okul çantaları defter ve kitap taşımak için kullanılır." → *Anahtar:* Nesnel / Zararsız Bilgi
  3. "Sınıftaki neredeyse herkes bu pahalı ışıklı çantayı aldı." → *Anahtar:* Safsata / Kanca Cümlesi
  4. "Milyonlarca kişi aldığına göre kesinlikle en iyisi budur, sen de hemen aldır." → *Anahtar:* Safsata / Kanca Cümlesi
- **Safsata Türü Sorusu:** *"Bu videoda kullanılan ana mantık safsatası hangisidir?"*
  - **A)** Çoğunluğa Başvurma
  - **B)** Korkuya Başvurma
  - **C)** Sahte Neden-Sonuç
  - **D)** Yapay Aciliyet ve Kıtlık
- **Doğru Yanıt:** **A)**

##### V5 — VİDEO V5 — Ekranlar ve Tabletler Gece Rüyalarını Lazerle Kaydediyor! (10 sn)
- **Yalın Siyah-Beyaz Metin Cümleleri (Safsata/Manipülasyon Seçimi):**
  1. "Teknoloji şirketleri bu korkunç gerçeği senden gizliyor." → *Anahtar:* Safsata / Kanca Cümlesi
  2. "Gece odanda açık kalan ekranlar görünmez lazerle rüyalarını filme alıp internete yüklüyor." → *Anahtar:* Safsata / Kanca Cümlesi
  3. "Gece uyurken tablet ve telefonları yataktan uzak tutmak uyku kalitesi için faydalıdır." → *Anahtar:* Nesnel / Zararsız Bilgi
  4. "Korkunç tehlikeyi durdurmak için bu videoyu hemen 10 arkadaşına gönder." → *Anahtar:* Safsata / Kanca Cümlesi
- **Safsata Türü Sorusu:** *"Bu videoda kullanılan ana mantık safsatası hangisidir?"*
  - **A)** Çoğunluğa Başvurma
  - **B)** Sahte Neden-Sonuç
  - **C)** Kanıtsız Mucize İddiası
  - **D)** Korkuya Başvurma ve Komplo
- **Doğru Yanıt:** **D)**

##### V6 — VİDEO V6 — 3 Milyon Takipçili Fenomen: Piramitleri Uzaylılar Yaptı! (10 sn)
- **Yalın Siyah-Beyaz Metin Cümleleri (Safsata/Manipülasyon Seçimi):**
  1. "Mısır piramitleri binlerce yıl önce büyük kireçtaşı bloklarla inşa edilmiştir." → *Anahtar:* Nesnel / Zararsız Bilgi
  2. "Okuldaki tarih kitaplarının hepsi yalan söylüyor." → *Anahtar:* Safsata / Kanca Cümlesi
  3. "Benim 3 milyon takipçim var, bana güvenin; eski insanlar bu ağır taşları taşıyamazdı, demek ki piramitleri kesinlikle uzaylılar yaptı." → *Anahtar:* Safsata / Kanca Cümlesi
  4. "Bilim insanları bu sırrı bilerek gizliyor." → *Anahtar:* Safsata / Kanca Cümlesi
- **Safsata Türü Sorusu:** *"Bu videoda kullanılan ana mantık safsatası hangisidir?"*
  - **A)** Yapay Aciliyet ve Kıtlık
  - **B)** Yanlış Otorite İddiası
  - **C)** Çoğunluğa Başvurma
  - **D)** Sahte Neden-Sonuç
- **Doğru Yanıt:** **B)**

#### C) Etkinlik 3.3 — Safsata Eşleştirme (6 Kart → 4 Kutu)
- **Yönerge:** Şimdi 6 kısa kanca cümlesini doğru mantık safsatası kutusuna yerleştirerek bilişsel darbeyi boz!
- **Hedef Kutular:** Sahte Neden-Sonuç / Kanıtsız Mucize | Yapay Aciliyet / Korku ve Komplo | Çoğunluğa Başvurma (Sürü Psikolojisi) | Yanlış Otorite / Cehalete Başvurma
- **M3-K3:** "Son 10 saniye! Hemen tıklayıp şifreni yazmazsan bedava 10.000 elmas siliniyor!" → *Doğru Kutu:* Yapay Aciliyet / Korku ve Komplo
- **M3-K1:** "Sadece bu neon mavi kalemle yazanların sınav notu otomatik 20 puan artıyor!" → *Doğru Kutu:* Sahte Neden-Sonuç / Kanıtsız Mucize
- **M3-K6:** "Benim 3 milyon takipçim var, bana güvenin; piramitleri kesinlikle uzaylılar yaptı!" → *Doğru Kutu:* Yanlış Otorite / Cehalete Başvurma
- **M3-K5:** "Milyonlarca öğrenci bu pahalı ışıklı çantayı aldı, herkes aldığına göre en iyisi budur!" → *Doğru Kutu:* Çoğunluğa Başvurma (Sürü Psikolojisi)
- **M3-K2:** "Her gece limonlu gazoz içenler 1 ayda 10 santim uzuyor, bilim insanları şokta!" → *Doğru Kutu:* Sahte Neden-Sonuç / Kanıtsız Mucize
- **M3-K4:** "Gece açık kalan ekranlar lazerle rüyalarını kaydediyor, hemen 10 arkadaşına at!" → *Doğru Kutu:* Yapay Aciliyet / Korku ve Komplo

#### D) Etkinlik 3.4 — Değerler Eğitimi Sorusu ve Açık Uçlu Nitel Yansıtma Sorusu 3
- **Değerler Sorusu:** İlk 3 saniyesinde siren sesi, kırmızı yazılar ve "ACİL PAYLAŞ!" uyarısı olan bir kısa video gördüğünde hemen paylaşmak yerine 3S (Sabitle – Sessize Al – Sorgula) yöntemini uygulamak hangi iki değerimizi güçlendirir?
  - **1)** Öz Denetim ve Sabır: Ani ses ve görüntü şoku karşısında duygularımı frenler, acele karar vermem. *(Hedef Değer)*
  - **2)** Sorgulayıcılık ve Sorumluluk: Söylentiyi ve mantık safsatasını kanıtla denetlemeden kimseye yaymam. *(Hedef Değer)*
  - **3)** Hızlı Paylaşım Refleksi: Önemli veya acil görünen bir uyarıyı başkaları geri kalmasın diye incelemeden iletebilirim. *(Çeldirici)*
- **Açık Uçlu Nitel Yansıtma Sorusu (M3):** Kısa videoyu sessize alıp sadece düz siyah-beyaz metni okuduğunda ne fark ettin? Kısaca 1 cümleyle yaz:

### 5.4 Modül 4 (`/modul-4`) — Kurgulanmış Kusursuzluk ve Tersine İllüzyon Mutfağı

#### A) Etkinlik 4.1 — Mini Deney Isınma Sorusu
- **Yönerge:** Bu çalışma masasına baktığında sence bu odada hiç dağınıklık yok mudur? İlk tahminini seç, sonra kamerayı biraz geri çekip gerçek kadrajı aç!
- **Paylaşım Metni:** "Her gün böyle düzenli ve stressiz çalışıyorum!"
  - **1)** Çok düzenli ve kusursuz bir oda olmalı
  - **2)** Sadece küçük temiz bir köşe çekilmiş olabilir
  - **3)** Bence bu tamamen yapay bir stüdyo

#### B) Etkinlik 4.2 — Kazı-Kazan Tuvali (5 Sahne: Ön/Son Kıyaslama Barometresi ve 2 Gizli Hile Seçimi)
- **Mikro Adım 1 (Kazıma Öncesi Barometre Sorusu):** *"Bu paylaşımı ekranında görsen kendi hayatınla kıyaslayıp eksiklik hisseder misin?"*
- **Ön Barometre Seçenekleri (1–3):** 1 = Eksiklik hissetmiyorum | 2 = Kısmen özeniyorum | 3 = Kendi yaşamımı eksik görüyorum
- **Mikro Adım 3 (Mutfak Hilesi Seçimi — 4 Seçenekten 2 Doğru Hile):**
  - *Seçenek Havuzu:* Kadraj Kırpma (Açı Seçimi) | Işık ve Renk Abartısı | Filtre ve Pürüzsüzleştirme | Yapay Lüks Dekor ve Sahneleme
- **Mikro Adım 4 (Kazıma Sonrası Barometre Sorusu):** *"Tüm sahneyi inceledikten sonra bu paylaşım karşısında şu an ne hissediyorsun?"*
- **Son Barometre Seçenekleri (1–3 — Ön Barometre ile Birebir Aynı Nötr Ölçek):** 1 = Eksiklik hissetmiyorum | 2 = Kısmen özeniyorum | 3 = Kendi yaşamımı eksik görüyorum

| Sahne | Alan | Paylaşım Yazısı | Doğru 2 Mutfak Hilesi |
|---|---|---|---|
| **K1** | Çalışma Ortamı | "Herkesin çalışma odası böyle olmalı! Kusursuz RGB düzenim!" | Yapay Lüks Dekor ve Sahneleme + Işık ve Renk Abartısı |
| **K2** | Beslenme ve Tüketim | "Sıradan bir pazar sabahım! Mermer masada kusursuz lezzet!" | Yapay Lüks Dekor ve Sahneleme + Işık ve Renk Abartısı |
| **K3** | Tatil ve Gezi | "Tüm yaz böyle kimsesiz, sakin ve kusursuz bir tatil!" | Kadraj Kırpma (Açı Seçimi) + Işık ve Renk Abartısı |
| **K4** | Dış Görünüş ve Öz Saygı | "Sıfır filtre! Sabah kalktığım en doğal halim!" | Filtre ve Pürüzsüzleştirme + Işık ve Renk Abartısı |
| **K5** | Sahne Arkası Gerçekliği | "Şehirden uzak, zahmetsiz ve masalsı doğa huzuru!" | Kadraj Kırpma (Açı Seçimi) + Yapay Lüks Dekor ve Sahneleme |

#### C) Etkinlik 4.3 — Vitrin mi, Gerçek Değer mi? (6 İfade → 2 Kutu)
- **Yönerge:** Şimdi 6 günlük yaşam cümlesini oku; her birini Vitrin Kıyaslaması (Yoksunluk Tuzağı) veya Öz Değer ve Gerçeklik Kalkanı kutusuna yerleştir.
- **Hedef Kutular:** Vitrin Kıyaslaması (Yoksunluk Tuzağı) | Öz Değer ve Gerçeklik Kalkanı
- **M4-E2:** "Ekranlarda gördüğüm kusursuz karelerin kadraj dışında gerçek bir hazırlık süreci vardır." → *Doğru Kutu:* Öz Değer ve Gerçeklik Kalkanı
- **M4-E1:** "Odası LED ışıklı ve dev ekranlı değilse iyi ders çalışılmaz." → *Doğru Kutu:* Vitrin Kıyaslaması (Yoksunluk Tuzağı)
- **M4-E3:** "Filtresiz fotoğrafım yeterince pürüzsüz değil, kendimi eksik hissediyorum." → *Doğru Kutu:* Vitrin Kıyaslaması (Yoksunluk Tuzağı)
- **M4-E4:** "Sade çalışma masamda düzenli çalışarak harika başarılar elde edebilirim." → *Doğru Kutu:* Öz Değer ve Gerçeklik Kalkanı
- **M4-E6:** "Ailemle ve arkadaşlarımla geçirdiğim samimi anlar, gösterişli fotoğraflardan daha değerlidir." → *Doğru Kutu:* Öz Değer ve Gerçeklik Kalkanı
- **M4-E5:** "Herkes lüks sonsuzluk havuzunda tatil yapıyor, bizim sade pikniğimiz çok sıkıcı." → *Doğru Kutu:* Vitrin Kıyaslaması (Yoksunluk Tuzağı)

#### D) Etkinlik 4.4 — Değerler Eğitimi Sorusu ve Açık Uçlu Nitel Yansıtma Sorusu 4
- **Değerler Sorusu:** Ekranlarda herkesin çok lüks, pürüzsüz ve hep kusursuz göründüğü paylaşımlara baktığında kendi hayatını eksik hissetmemek için hangi iki değer seni en güçlü biçimde korur?
  - **1)** Mütevazılık ve Öz Saygı: Kendimi ve doğal halimi yapay filtrelerle kıyaslamadan sever, olduğum gibi değerli görürüm. *(Hedef Değer)*
  - **2)** Vitrin Standartlarına Uyum: Ekranlarda öne çıkan düzen ve filtre standartlarına uymak kendimi daha iyi hissetmemi sağlar. *(Çeldirici)*
  - **3)** Tasarruf ve Gerçekçilik: Gösterişli ekran vitrinlerine özenip ihtiyaç dışı tüketim yerine gerçek yaşamımın kıymetini bilirim. *(Hedef Değer)*
- **Açık Uçlu Nitel Yansıtma Sorusu (M4):** Parlak vitrin katmanını kazıyıp altındaki gerçekliği gördüğünde aklından geçen en önemli düşünce ne oldu? Kısaca 1 cümleyle yaz:

---

## 6. Veritabanına Kaydedilmeyen Destekleyici Düşünme ve Tanıtım Soruları

### 6.1 Eğitim ve Kaynaklar Merkezi (`/egitim`) — 4 Ders Düşünme Sorusu
*(Yalnızca sınıf içi tartışma ve bireysel düşünme amaçlıdır; öğrenci yanıtı kaydedilmez.)*

1. **Ders 1: 15 Yaş Uçurumu Nedir? "Çifte Kalkan" ve Dijital Ehliyet Neden Gerekli?:** Henüz kendi sosyal medya hesabın olmasa bile arkadaş gruplarından veya başka ekranlardan gelen bir görseli neden sorgulamalısın?
2. **Ders 2: Algoritmik Göz Kamaşması — Parlak Pikseller Gözümüzü Nasıl Boyar?:** Aynı nötr cümlenin altına karanlık mavi bir fotoğraf yerine gün ışığında bir fotoğraf koyulsa sende nasıl bir duygu değişimi olur?
3. **Ders 3: Bilişsel Darbe ve Bilişsel Sıkışma — İlk 3 Saniyede Beynimizde Neler Olur?:** Çok yüksek sesli ve zıplayan yazılı bir videonun sesini kapatıp durdurduğunda cümlenin gücü neden bir anda azalır?
4. **Ders 4: Değerlerimiz Bizim Kalkanımızdır:** Sence "Dijital Ehliyet Yemini" cümlelerinden hangisi senin sınıf veya ev hayatında en sık kullanacağın kural olacak?

### 6.2 Ana Sayfa (`/`) — Mini Otopsi Tanıtım Deneyi
*(Ziyaretçi tanıtım alanıdır; puanlanmaz ve veritabanına kaydedilmez. İki nötr tahmin seçeneği: `Gerçek bir kare görünüyor` | `Düzenlenmiş veya kurgu olabilir`.)*

1. **Vaka 1 — Sosyal akışta 120 bin beğeni alan "Gece Parlayan Kristal Orman" fotoğrafı:** Görselde her yaprak altın bir ışıkla parlıyor, gölün yüzeyi ayna gibi pürüzsüz görünüyor ve gökyüzünde aynı anda üç farklı renkte aurora ışığı yer alıyor.
2. **Vaka 2 — Kısa dikey video akışında kırmızı büyük harflerle: "YARINDAN İTİBAREN OKUL ÇANTALARI YASAKLANIYOR!":** İlk 2 saniyede siren benzeri bir ses efekti çalıyor, ekranda dev kırmızı harfler beliriyor ve anlatıcı nefes almadan "Hemen arkadaşına gönder!" diyor.

---

## 7. Psikometrik Tarafsızlık, Teknik Denetim ve Kapsam Notu

- **Doğrulanmış Aktif Ölçme Maddesi Özeti:**
  - Bilişsel Kalkan Ön Test / Son Test: **12 madde** (`T01–T12`, 4 boyut × 3 madde, cevap anahtarı dengesi `3/3/3/3`).
  - Dijital Göreli Yoksunluk Öz Bildirim Ölçeği: **8 madde** (`Y1–Y8`, 5'li Likert, `Y6` ve `Y8` ters puanlı).
  - Modül 5 Dijital Direksiyon Uygulama Sınavı: **10 durak** (`D1–D10`, 8 manipülatif + 2 güvenilir kontrol durağı; her durakta 4 standart nötr seçenek `A–D`).
  - Süreç İçi Etkinlik Soruları (Modül 1–4): **4 ısınma**, **8 ilk bakış**, **15 sahte bellek maddesi**, **6 safsata türü sorusu**, **5 ön + 5 son kıyaslama barometresi**, **24 sınıflandırma/eşleştirme kartı**, **4 değerler seçimi** ve **4 açık uçlu nitel yansıtma sorusu**.
- **Tarafsızlık ve Bilimsel Güvenilirlik:** Tüm ölçek ve sınav seçenekleri tek tip nötr renk ve yazı biçimiyle sunulur; şimşek/uyarı ikonu, emoji, ünlem ipucu veya yönlendirici sıfat içermez.
- **Kullanılmayan Eski Taslak Dosyalar Notu:** Proje deposundaki `src/data/assessmentItems.js` ve `src/data/drivingEthicsData.js` dosyaları portalın hiçbir bileşeni tarafından içe aktarılmamaktadır (aktif değildir) ve bu nedenle resmî uygulama kapsamı dışındadır.
