// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum ve Dolaşım 1. Döngü 2. Grup 23-24)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "Öksürük ile ilgili aşağıdaki bilgilerden hangisi doğrudur?",
    "options": [
      "Hızlı ve yavaş adapte olan olmak üzere 2 çeşit mekanosensör vardır",
      "4 haftadır öksüren hastanın akut öksürüğü vardır",
      "Kronik öksürüğü olan sigara içmeyen yetişkinlerin %50'sinden fazlasında astım vardır",
      "Mekanosensörler mekanik uyarılaria uyarılıp kimyasal uyarılarla uyarılmazlar",
      "Kemosensörler ile olan afferent ileti mekanosensörlerden hızlıdır"
    ],
    "correctAnswer": "Hızlı ve yavaş adapte olan olmak üzere 2 çeşit mekanosensör vardır"
  },
  {
    "qNumber": "2",
    "question": "Astım ve solunum fonksiyon testleri (SFT) İlişkilerinden hangisi yanlıstır?",
    "options": [
      "FVC değerinin %50'nin altında olması ağır astım ile uyumludur",
      "Karbonmonoksit Difüzyon Testi (DLCO) artmış ya da normaldir",
      "Spirometrinin normal olması astım tanısını ekarte ettirmez",
      "Astımda reversibilite testi negatif olabilir",
      "Bronş provokasyon testinin pozitif olması astım için kesin tanı koydurucu değildir"
    ],
    "correctAnswer": "FVC değerinin %50'nin altında olması ağır astım ile uyumludur"
  },
  {
    "qNumber": "3",
    "question": "Astımda aşağıdaki fizik muayene bulgularından hangisi beklenmez?",
    "options": [
      "Inspiratuvar ral",
      "Normal solunum sesleri",
      "Ekspiratuvar ronküs",
      "Perküsyonda hipersonorite",
      "Sessiz akciğer"
    ],
    "correctAnswer": "Inspiratuvar ral"
  },
  {
    "qNumber": "4",
    "question": "Astım atak ile başvuran bir hastada aşağıdakilerden hangisi atağa yol açmış olamaz?",
    "options": [
      "Serum total IgE'sinin 1000 KU/L olması",
      "Inhale kortikosteroid dozunun düşük olması",
      "Nonsteroid antiinflamatuvar ilaç kullanması",
      "Viral üst solunum yolu enfeksiyonu geçirmesi",
      "Alerjisi olan kedi ile aynı ortamda bulunması"
    ],
    "correctAnswer": "Serum total IgE'sinin 1000 KU/L olması"
  },
  {
    "qNumber": "5",
    "question": "Anafilaksi ile başvuran hangi hastaya adrenalin uygulanması kontrendikedir?",
    "options": [
      "Hiçbiri",
      "Aort anevrizması varsa",
      "Yakın zamanda intrakranial cerrahi müdahale geçirmişse",
      "Kontrol altında olmayan hipertiroidi",
      "Trisiklik antidepresan kullanıyorsa"
    ],
    "correctAnswer": "Hiçbiri"
  },
  {
    "qNumber": "6",
    "question": "45 yaş erkek hastanın 10 haftadır öksürüğü olup aşağıdaki nedenlerden hangisi öncelikle düşünülmez?",
    "options": [
      "Pnömoni",
      "Gastroōzofageal reflü",
      "ACE inhibitörü ilacı kullanımı",
      "Astım",
      "Üst hava yolu öksürük sendromu"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "7",
    "question": "Öksürük ve eklem ağrıları ile başvuran ve radyografisi ekte verilen hastada en muhtemel tanı hangisidir?",
    "options": [
      "Sarkoidoz",
      "Pnömoni",
      "KOAH",
      "Pnömotoraks",
      "Plevral efüzyon"
    ],
    "correctAnswer": "Sarkoidoz"
  },
  {
    "qNumber": "8",
    "question": "Öksürük ve kilo kaybı ile başvuran ve radyografisi ekte verilen hasta için doğru tanı hangisidir?",
    "options": [
      "Akciğer kanseri",
      "Akciğer ödemi",
      "Pnömotoraks",
      "Pnömoni",
      "Hemotoraks"
    ],
    "correctAnswer": "Akciğer kanseri"
  },
  {
    "qNumber": "9",
    "question": "Nefes darlığı ile başvuran 49 yaşındaki kadın hastaya tetkikler sonucunda pulmoner emboli tanısı konuldu. Aşağıda verilenlerden hangisi bu olgunun akciğer grafisinde beklenen muhtemel lezyonlar arasında yer almaz?",
    "options": [
      "Apikal kep",
      "Hampton",
      "Westenmark işareti",
      "Plevral efüzyon",
      "Lineer atelektazi"
    ],
    "correctAnswer": "Apikal kep"
  },
  {
    "qNumber": "10",
    "question": "Aşağıda verilenlerden hangisi ampiyem ile uyumludur?",
    "options": [
      "Plevral aralıkta pūy ya da mikroorganima saptanır",
      "Sıvı, bol miktarda monosit içerir",
      "LDH sıklıkla düşük kalır",
      "Trigliserid düzeyi 110 mg/dL üzerindedir",
      "Sıklıkla iatrojenik olarak gelişir"
    ],
    "correctAnswer": "Plevral aralıkta pūy ya da mikroorganima saptanır"
  },
  {
    "qNumber": "11",
    "question": "Aşağıda verilenlerden hangisi tüberküloz plörezi ile uyumludur?",
    "options": [
      "Lenfositten zengindir",
      "ADA düzeyi düşüktür",
      "Glukoz artmıştır",
      "Amilaz yüksektir",
      "LDH azalmıştır"
    ],
    "correctAnswer": "Lenfositten zengindir"
  },
  {
    "qNumber": "12",
    "question": "Nefes darlığı ile başvuran olgu, istenen konsültasyon üzerine acil serviste değerlendirildi. Olgunun wells skorunun 1 puan ve d-dimerinin normal olduğu saptandı. Bu olguda embolinin dışlanması için sonraki adım ne olmalıdır?",
    "options": [
      "Ek bir tetkik gerekmez",
      "Ventilasyon/Perfüzyon sintigrafisi",
      "Toraks BT-Anjiyo",
      "Yatak başı EKOKARDİYOGRAFİ",
      "Alt extremite doppler USG"
    ],
    "correctAnswer": "Ek bir tetkik gerekmez"
  },
  {
    "qNumber": "13",
    "question": "Boyunda şişlik ile başvuran hastanın akciğer grafisinde 4 cm çapında düzensiz sınırlı kitle saptandı. Boyun muayenesinde sağ supraklavikuler bölgede 2 cm boyutlu sert vasıflı lenfadenopati saptandı. Lenfadenopatiden yapılan iğne aspirasyonu ile hastaya akciğer adenokanseri tanısı konuldu. Başka organlarda metastazı olmayan hastanın, mevcut bilgiler ışığında hastalığın evresi ile ilgili en doğru seçenek hangisidir?",
    "options": [
      "Evre 3",
      "Evre 4",
      "Evre 1",
      "Evre 2",
      "Evre 0"
    ],
    "correctAnswer": "Evre 3"
  },
  {
    "qNumber": "14",
    "question": "Akciğer kanseri düşünülerek bronkoskopi yapılan hastanın, tetkikleri devam etmekte iken nefes darlığı ile acil servise başvurduğu ve alınan BT-anjiyoda pulmoner emboll saptandığı öğrenildi. Bu olgunun patolojik tanısının en muhtemel hangisi olması beklenir?",
    "options": [
      "Akciğer adenokanseri",
      "Küçük hücreli akciğer kanseri",
      "Epidermoid akciğer kanseri",
      "Büyük hücreli akciğer kanseri",
      "Adenosquamöz akciğer kanseri"
    ],
    "correctAnswer": "Akciğer adenokanseri"
  },
  {
    "qNumber": "15",
    "question": "Aşağıda verilenlerden hangisi vena cava superior sendromu ile ilgili özellikler arasında yer almaz?",
    "options": [
      "Myozis ve pitozis olur",
      "Genellikle akciğer kanserlerine bağlı olarak gelişir",
      "Nadiren kanser dışı iyi huylu hastalıklara bağlı olarak da gelişir",
      "Juguler venoz dolgunluk olur",
      "Yüzde ve boyunda şişlik ve kızarıklık olur"
    ],
    "correctAnswer": "Myozis ve pitozis olur"
  },
  {
    "qNumber": "16",
    "question": "Yirmi İki yaşında banka memuru kadın hasta 3 yıldır sigara kullanmaktaymış. Polikliniğinize sigara bırakmak için başvurdu. Bu süre içerisinde 1 kez sigarayı 10 gün süre ile bırakmış. Yaz tatiline gidince arkadaş etkisi ile tekrar başlamış. Hastanın FNBT skoru :8 ve ilk sigarasını ilk 5 dakikada içiyormuş. Günlük içtiği sigara 18 tane imiş. NRT için aşağıdakilerden hangisi bu hasta için uygundur?",
    "options": [
      "Nikotin Bandı 21mg/24 saatlik",
      "Nikotin bandı 17mg/12 saatlik",
      "Nikotin sakızı 4mg",
      "Nikotin sakızı 2mg",
      "Nikotin bandı 7mg/24 saatlik"
    ],
    "correctAnswer": "Nikotin Bandı 21mg/24 saatlik"
  },
  {
    "qNumber": "17",
    "question": "Akciğer kanserli bir olguda cerrahi planlanmaktadır. Ancak ameliyat kararı için sağ paratrakeal lokasyonda 1.5 cm boyutlu lenf nodunun malign ya da benign olduğunun tespiti önem arz etmektedir. Bahsedilen lenf nodunun aydınlatılması konusunda en değerli yöntem (spesifitesi en yüksek) aşağıdakilerden hangisidir?",
    "options": [
      "EBUS igne aspirasyonu",
      "Akciğer tomografisi",
      "PET",
      "PET-CT",
      "NMR"
    ],
    "correctAnswer": "EBUS igne aspirasyonu"
  },
  {
    "qNumber": "18",
    "question": "Aşağıda verilen asit-baz bozukluğu sebep sonuç İlişkilerinden hangisi vanlıstır?",
    "options": [
      "Pulmoner Emboli-Solunumsal Asidoz",
      "Anksiyete-Solunumsal Alkaloz",
      "Metanol intoksikasyonu-Metabolik asidoz",
      "Solunum depresyonu-Solunumsal asidoz",
      "Diüretik kullanımı-Metabolik alkaloz"
    ],
    "correctAnswer": "Pulmoner Emboli-Solunumsal Asidoz"
  },
  {
    "qNumber": "19",
    "question": "Aşağıdakilerden hangisi Arter Kan Gazları için yanlıstır?",
    "options": [
      "Hipoventilasyon durumunda PaCO2 değeri 35 mmHg'nın altında saptanır",
      "Oksijenlenme PaO2 ve SaO2 ile değerlendirilir",
      "pH değeri asit-baz bozukluğunun tipi hakkında bilgi vermez",
      "Respiratuvar asidozda kompanzasyon için HCОЗ değerinde artma olur",
      "Radial arter AKG almak için en sık kullanılan arterlerden biridir"
    ],
    "correctAnswer": "Hipoventilasyon durumunda PaCO2 değeri 35 mmHg'nın altında saptanır"
  },
  {
    "qNumber": "20",
    "question": "Aşağıda verilen DLCO'nun azaldığı durumlardan hangisi yanlıştır?",
    "options": [
      "Polisitemi",
      "Amfizem",
      "Interstisyel akciğer hastalıkları",
      "Obstrüktif akciğer hastalıkları",
      "Pulmoner Emboli"
    ],
    "correctAnswer": "Polisitemi"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerden hangisi çomak parmak sebebi değildir?",
    "options": [
      "Viral pnömoni",
      "Akciğer apsesi",
      "Bronşiektazi",
      "Siyanotik konjenital kalp hastalıkları",
      "Hepatik siroz"
    ],
    "correctAnswer": "Viral pnömoni"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdakilerden hangisi mMRC dispne skalasına göre derece 2 dispnedir?",
    "options": [
      "Nefes darlığı nedeni ile düz yolda kendi yaşıtlarıma göre daha yavaş yürümek ya da ara ara dinlenmek zorunda kalmak",
      "Düz yolda 100 metre veya birkaç dakika yürüyünce nefes darlığı hissetmek",
      "Sadece ağır egzersiz sırasında nefes darlığı hissetmek",
      "Nefes darlığı nedeniyle evden çıkamamak",
      "Düz yolda hızlı yürüyünce ya da hafif yokuş çıkarken nefes darlığı hissetmek"
    ],
    "correctAnswer": "Nefes darlığı nedeni ile düz yolda kendi yaşıtlarıma göre daha yavaş yürümek ya da ara ara dinlenmek zorunda kalmak"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi hemoptizi ile ilgili olarak vanlıştır?",
    "options": [
      "Çoğunlukla üst solunum yolu kaynaklıdır",
      "PH özelliği baziktir",
      "Kan parlak kırmızı renktedir",
      "24 saatte 600 ml ve üzeri masif hemoptizi olarak adlandırılır",
      "Bronşial arterden kaynaklanan kanamalar daha ciddi seyirlidir"
    ],
    "correctAnswer": "Çoğunlukla üst solunum yolu kaynaklıdır"
  },
  {
    "qNumber": "24",
    "question": "Hangisi Meslek astımında bulunmak zorunda değildir?",
    "options": [
      "Semptomların sadece işyerinde ortaya çıkması ve evde görülmemesi",
      "Semptomların iş günlerinde daha çok görülmesi ve tatillerde pek görülmemesi",
      "Semptomların işe girdikten sonraki tarihte başlamış olması",
      "İşyerinde mesleki astıma yol açtığı bilinen bir maddeyle temasın olması",
      "İşe girmeden önce astım tanısının olmaması"
    ],
    "correctAnswer": "Semptomların sadece işyerinde ortaya çıkması ve evde görülmemesi"
  },
  {
    "qNumber": "25",
    "question": "Rezolüsyonu geciken pnömoni ne anlama gelir?",
    "options": [
      "Klinik olarak iyileşmiş ama röntgen bulguları henüz yeterince düzelmemiş olgu",
      "Röntgen bulguları iyileşmiş ama kliniği henüz yeterince düzelmemiş olgu",
      "Kliniği İyileşmiş ama laboratuvar testleri henüz yeterince düzelmemiş olgu",
      "Röntgen bulguları düzelmiş ama laboratuvar testleri henüz yeterince iyileşmemiş olgu",
      "Röntgen bulguları düzelmiş ama laboratuvar testleri ve klinik bulguları henüz yeterince İyileşmemiş olgu"
    ],
    "correctAnswer": "Klinik olarak iyileşmiş ama röntgen bulguları henüz yeterince düzelmemiş olgu"
  },
  {
    "qNumber": "26",
    "question": "Hangi bulgu bakteriyel pnömonilerden çok viral pnömoniler lehinedir?",
    "options": [
      "Prokalsitonin <0,1 mcg/L",
      "CRP>60 mg/L",
      "Röntgende lober pnömoni",
      "Ani gürültülü başlangıç",
      "Alt solunum yollarıyla sınırlı klinik görünüm"
    ],
    "correctAnswer": "Prokalsitonin <0,1 mcg/L"
  },
  {
    "qNumber": "27",
    "question": "Pnömonili olguda toraks BT ne zaman gerekli değildir?",
    "options": [
      "65 yaş üstü ve komorbitesi olan olgularda",
      "Klinik olarak kötüleşen olgularda",
      "Tedaviye cevap vermeyen olgularda",
      "Pulmoner tromboemboliden kuşkulanılan olgularda",
      "Radyografilerde kitleden kuşkulanılan olgularda"
    ],
    "correctAnswer": "65 yaş üstü ve komorbitesi olan olgularda"
  },
  {
    "qNumber": "28",
    "question": "Hangisi tüberküloz için yeterince tanı koydurucu değildir?",
    "options": [
      "Hastanın akciğer tüberkülozuyla uyumlu radyolojik bulgularının olması",
      "Uygun kliniği olan hastada balgamda ARB pozitifliği",
      "Biyopside tüberkülozia uyumlu kazeifikasyon nekrozu İçeren granülom varlığı",
      "Balgam kültüründe tüberküloz basilinin üremesi",
      "Hasta ömeklerinde nükleik asit çoğaltma testlerinin tüberküloz için pozitif bulunması"
    ],
    "correctAnswer": "Hastanın akciğer tüberkülozuyla uyumlu radyolojik bulgularının olması"
  },
  {
    "qNumber": "29",
    "question": "Tüberkülozda tedavi başarısızlığı nedir?",
    "options": [
      "Hastanın 5 aylık tedaviye rağmen iyileşmemesidir",
      "Hastanın ölmesidir",
      "Hastaya zamanında tanı konulamaması ve 3 ay içinde tedaviye başlanamamasıdır",
      "Hastanın tedaviyi yarıda bırakmasıdır",
      "Tedaviyle iyileşen hastanın tedavi kesilince tekrar hastalanmasıdır"
    ],
    "correctAnswer": "Hastanın 5 aylık tedaviye rağmen iyileşmemesidir"
  },
  {
    "qNumber": "30",
    "question": "Aspirasyon pnömonisi düşündüğünüz bir hastada sıklıkla etken olan ve bu hastada kullanacağınız antibiyotiğin spektrumunun mutlaka kapsaması gereken patojenler aşağıdakilerden hangisidir?",
    "options": [
      "Anaeroplar",
      "Gram pozitif koklar",
      "Gram negatif basiller",
      "Atipik mikroorganizmalar",
      "Tipik bakteriler"
    ],
    "correctAnswer": "Anaeroplar"
  },
  {
    "qNumber": "31",
    "question": "\"COVID-19 ile uyumlu bir enfeksiyon sırasında veya sonrasında gelişen belirti ve semptomlar 12 haftadan fazla sürer ve alternatif bir tanı ile açıklanmaz\" Bu tanım aşağıdakilerden hangisini ifade eder?",
    "options": [
      "Post COVID-19",
      "Ongoing COVID-19",
      "Long COVID-19",
      "Late COVID-19",
      "Prolonged COVID-19"
    ],
    "correctAnswer": "Post COVID-19"
  },
  {
    "qNumber": "32",
    "question": "İnfluenza olgularının hangisinde antiviral tedavi şart değildir?",
    "options": [
      "ILI tablosunda genç ve riski olmayan hastalar",
      "SARI tablosunda genç ve riski olmayan hastalar",
      "ILI tablosunda 65 yaş üstü hastalar",
      "SARI tablosunda 65 yaş üstü hastalar",
      "Yoğun bakımda tedavi gereken olgular"
    ],
    "correctAnswer": "ILI tablosunda genç ve riski olmayan hastalar"
  },
  {
    "qNumber": "33",
    "question": "Hangisi pnömonilerde bildirilen muayene bulguları arasında değildir?",
    "options": [
      "Perküsyonda hipersonorite",
      "Takipne",
      "Tuber sufi",
      "Siyanoz",
      "Lokal fremitus artışı"
    ],
    "correctAnswer": "Perküsyonda hipersonorite"
  },
  {
    "qNumber": "34",
    "question": "Viral solunum yolu enfeksiyonu hastası olan evde diğer kişilere bulaşmayı hangisi önlemez?",
    "options": [
      "Oda sıcaklığının 23 dereceden yukarıya çıkarılmaması",
      "Evin sürekli havalandırılması",
      "Hasta odasının, banyo ve tuvaletinin ayrılması",
      "Hastanın maske kullanması",
      "Diğer kişilerin hastayla 1,5-2 metre mesafeyl korumaları"
    ],
    "correctAnswer": "Oda sıcaklığının 23 dereceden yukarıya çıkarılmaması"
  },
  {
    "qNumber": "35",
    "question": "Aşağıdakilerden hangisi rüptüre Kist Hidatik görüntü bulgusudur?",
    "options": [
      "Çift kubbe",
      "Hampton",
      "Satellit",
      "Galaxy",
      "Yumurta kabuğu"
    ],
    "correctAnswer": "Çift kubbe"
  },
  {
    "qNumber": "36",
    "question": "Ampiyem tanı kriterlerinden hangisi doğrudur?",
    "options": [
      "Plevral sıvı pH<7.2",
      "Plevral sıvı LDH<200IU",
      "Plevral glukoz>90mg/d",
      "Plevral kolesterol>20mg/dl",
      "Plevral sıvı trigliseridi<160mg/dl"
    ],
    "correctAnswer": "Plevral sıvı pH<7.2"
  },
  {
    "qNumber": "37",
    "question": "Bronşektazi için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Silendirik bronşektazide dallanma sayısı normaldir",
      "Variköz bronşektazide dallanma sayısı normaldir",
      "Silendirik bronşektazide dallanma sayısı azalır",
      "Sakküler bronşektazide dallanma sayısı normaldir",
      "Silendirik bronşektazide duvarlar normaldir"
    ],
    "correctAnswer": "Silendirik bronşektazide dallanma sayısı normaldir"
  },
  {
    "qNumber": "38",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 54 yaşında kadın hasta başvuruyor. Daha önce bırakma girişimi olmamış. Son 5 yıldır günde 10 adet sigara İçiyormuş. İlk sigarasını sabah uyandıktan 15 dakika sonra içiyormuş. Son 1 yıldır HT (Beta blokör kullanıyor) ve Pemfigus tanısı (20 yıldır) varmış. Tetkiklerinde patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 4 mg",
      "Nikotin bandı 20TTS",
      "Bupropion",
      "Nikotin bandı 10TTS",
      "Nikotin sakızı 2mg"
    ],
    "correctAnswer": "Nikotin sakızı 4 mg"
  },
  {
    "qNumber": "39",
    "question": "Aşağıdakilerden hangisi nikotin molekülü İçin doğrudur?",
    "options": [
      "Alkali ortamda kolay emilir",
      "Sıvı formu yoktur",
      "Kotinin kanda 64 saat kalır",
      "Bir sigarada ortalama 40mg vardır",
      "Vazodilatator etkilidir"
    ],
    "correctAnswer": "Alkali ortamda kolay emilir"
  },
  {
    "qNumber": "40",
    "question": "Plöretik ağrı için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Analjezik cevabı vardır",
      "Göğüs ön bölgede hissedilir",
      "Visseral plevra ağrılıdır",
      "Ağrı dermatomal düzen göstermez",
      "Yan ağrı tipik değildir"
    ],
    "correctAnswer": "Analjezik cevabı vardır"
  },
  {
    "qNumber": "41",
    "question": "Tüberküloz tedavisi sırasında ilaçla ilişkili toksik hepatit geliştiğinde hangisi yapılmaz?",
    "options": [
      "ALT ve AST yüksekliği en az bir ay süreyi aşacak şekilde devamlılık göstermeden ilaç kesilmez",
      "Hepatitle ilişkili klinik bulgu (sarılık, kusma vb) varsa İlaç kesilir",
      "Total bilirubin 1,5 gr/di'den yüksekse geçmişse ilaç kesilir",
      "ALT ve AST normal düzeyin üst sınırını 3 kat aşmışsa İlaç kesilir",
      "Transaminazlar hastadaki başlangıç değerinin 5 katını geçmişse ilaç kesilir"
    ],
    "correctAnswer": "ALT ve AST yüksekliği en az bir ay süreyi aşacak şekilde devamlılık göstermeden ilaç kesilmez"
  },
  {
    "qNumber": "42",
    "question": "Tip-3 solunum yetmezliğinde hangi anatomik komponent etkilenmektedir?",
    "options": [
      "Bölgesel alveoler kollaps olmaktadır",
      "Solunum kasları tutulur",
      "Pulmoner vasküler yetersizlik olur",
      "Hava yolu disfonksiyonu olur",
      "Tüm dokular etkilenir"
    ],
    "correctAnswer": "Bölgesel alveoler kollaps olmaktadır"
  },
  {
    "qNumber": "43",
    "question": "Oksijen destek tedavileri ile ilgili hangisi yanlıştır?",
    "options": [
      "Yüksek akımlı nazal kanül cihazı ile hastaya tidal volüm desteği de sağlanır",
      "Nazal kanül ile %44 ün üzerinde oksijen verilebilmesi mümkün değildir",
      "Rezervuarlı oksijen maskesi daha yüksek genellikle %80 ve üzeri oksijen ihtiyacında tercih edilir",
      "Yüksek akımlı nazal kanül belirli bir akış hızı ile oksijen desteği sağlar",
      "Noninvaziv mekanik ventilasyon uygulanan hastanın spontan solunumunun olması gerekmektedir"
    ],
    "correctAnswer": "Yüksek akımlı nazal kanül cihazı ile hastaya tidal volüm desteği de sağlanır"
  },
  {
    "qNumber": "44",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FIO2 oranı > 300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FIO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FIO2 oranı > 300 mmHg olmalıdır"
  },
  {
    "qNumber": "45",
    "question": "Acil servise, kusma ve ateş şikayetleriyle başvuran 60 yaşındaki bir erkek hastanın özgeçmişinde, geçmişte inme sonrası yutma güçlüğü yaşadığı ve beslenmeye yardımcı olmak için enteral beslenme cihazı kullanıldığı belirtilmiştir. Hastanın akciğer muayenesinde raller duyulmaktadır ve akciğer grafisinde infiltrasyonlar görünmektedir. Bu klinik bulgulara göre, aşağıdaki seçeneklerden hangisi en olası tanıyı göstermektedir?",
    "options": [
      "Aspirasyon pnömonisi",
      "Pnömotoraks",
      "Akut pankreatit",
      "Konjestif kalp yetmezliği",
      "Pulmoner emboli"
    ],
    "correctAnswer": "Aspirasyon pnömonisi"
  },
  {
    "qNumber": "46",
    "question": "20 y, Erkek Banyoya girdikten yarım saat sonra bilinçsiz bir şekilde bulunuyor Kendi imkanları ile acil servisimize getiriliyor (1.5 s'lik mesafe), yolda şuurunda hafif bir iyileşme görülüyor. Acil servisimize getirildiğinde; Genel Durum: kötü, GKS: 11, Tansiyon: 90/60 mmHg, Diğer lab. ve sistem muayenelerinde özellik yokVakadaki en olası ön tanınız nedir?",
    "options": [
      "Karbonmonoksit Intoksikasyonu",
      "Pulmoner Emboli",
      "Astım atağı",
      "Pnömoni",
      "Pnömotoraks"
    ],
    "correctAnswer": "Karbonmonoksit Intoksikasyonu"
  },
  {
    "qNumber": "47",
    "question": "Oksihemoglobin Disosiasyon Eğrisi'ni sağa kaydıran (affiniteyi azaltan) etkiler hangi şıkta doğru verilmiştir?\nI- Düşük pH\nII-Yüksek pH\nIII-Yüksek iSI\nIV- Yüksek CO2 seviyesi",
    "options": [
      "I-III-IV",
      "I-IV",
      "II-III",
      "I-III",
      "II-III-IV"
    ],
    "correctAnswer": "I-III-IV"
  },
  {
    "qNumber": "48",
    "question": "Kısa kan gazı analizinde hastada olası patolojiler nelerdir? (pH 7.019, pCO2 188, HCO3 47)",
    "options": [
      "I-III (Hiperkarbi - Asidoz)",
      "II-III",
      "I-II-III",
      "Yalnızca I",
      "II-III"
    ],
    "correctAnswer": "I-III (Hiperkarbi - Asidoz)"
  },
  {
    "qNumber": "49",
    "question": "Non-Invaziv mekanik ventilasyon (NIMV) ile İnvaziv mekanik ventilasyonu (IMV) karşılaştıran açıklamalardan hangisi veya hangileri doğrudur?\nI- NIMV yoğun bakımlarda kullanılmaz IMV kullanılır.\nII- NIMV de, IMV de maske ile uygulanır.\nIII-NIMV solunum yetmezliğinde kullanılmaz iken IMV solunum yetmezliğinde kullanılır.",
    "options": [
      "Hiç biri",
      "Hepsi",
      "II-III",
      "1-III",
      "Yalnız III"
    ],
    "correctAnswer": "Hiç biri"
  },
  {
    "qNumber": "50",
    "question": "Aşağıdaki maddelerden hangisi veya hangileri solunum destek sistemlerinin kullanım endikasyonları içindedir?\n1- Dirençli hipoksemi\nII- Dirençli hiperkarbi\nIII- Böbrek yetmezliğine sekonder metabolik asidoz\nIV- Bilinç kaybına bağlı hava yolu kontrolünün sağlanamaması",
    "options": [
      "I-II-IV",
      "I ve II",
      "I ve III",
      "I-II-III",
      "Hepsi"
    ],
    "correctAnswer": "I-II-IV"
  },
  {
    "qNumber": "51",
    "question": "1 haftadır Astım atak ndeniyle Göğüs Hastalıkları servisinde yatan hastada aşağıdaki durumlardan hangisi olursa taburculuğu uygun değildir?",
    "options": [
      "Gece nefes darlığı nedeni ile uyanıyor ise",
      "Oda havasında saturasyonu>90 ise",
      "Solunum fonksiyon testinde FEV1>%70 ise",
      "Kısa etkili beta agonistlere (SABA) 3-4 saatten daha kısa aralıklarla gereksinim olmaması",
      "Rahatça yürüyüp günlük işlerini yapabiliyor ise"
    ],
    "correctAnswer": "Gece nefes darlığı nedeni ile uyanıyor ise"
  },
  {
    "qNumber": "52",
    "question": "25 yaş kadın, 3 yıldır yıl boyu olan, tozla ve ilkbaharda artan, her gün olan hapşırık, burun akıntısı ve kaşıntısı şikayeti ile başvurdu. Hapşırık krizleri ile haftada 2-3 gece uykudan uyanması gerekiyormuş. Bu şikayetleri İçin hiç tedavi almamış. Deri prik testinde ev tozu akarı pozitif saptandı. Bu hastada tedavide öncelikle hangi ilaç kullanılır?",
    "options": [
      "intranazal kortikosteroid",
      "oral antihistaminik",
      "intranazal antihistaminik",
      "lökotrien reseptör antagonisti",
      "sistemik steroid"
    ],
    "correctAnswer": "intranazal kortikosteroid"
  },
  {
    "qNumber": "53",
    "question": "Aşağıdaki ilaçlardan hangisi antianjinal etkili değildir?",
    "options": [
      "Propafenon",
      "Metoprolol",
      "Diltiazem",
      "Trimetazidin",
      "Ivabradin"
    ],
    "correctAnswer": "Propafenon"
  },
  {
    "qNumber": "54",
    "question": "Aşağıdaki hastalardan hangisine kardiyovasküler risk tahmini yapmaya gerek vardır?",
    "options": [
      "Evre 1 hipertansiyonu olan hastalar",
      "Ailesel hiperkolesterolemi tanısı olan hastalar",
      ">20 yıl süren Tip 1 DM olan hastalar",
      "Koroner stent öyküsü olan hastalar",
      "GFR <30 mL/dak/1.73 m² olan kronik böbrek yetmezliği hastaları"
    ],
    "correctAnswer": "Evre 1 hipertansiyonu olan hastalar"
  },
  {
    "qNumber": "55",
    "question": "Aşağıdakilerden hangisi trombolitik tedavi veya acil reperfüzyon stratejisi uygulanması gereken durumlardan biridir?",
    "options": [
      "Şiddetli ve uzun süreli anjinal ağrı ile başvuran ve EKG'sinde yeni gelişmiş sol dal bloku bulunan hastalar",
      "Akut ST elevasyonsuz miyokard infarktüsü",
      "Varyant anjina",
      "Akut miyokard infarktüsüne eşlik eden göğüs ağrısının 3 gün önce başladığı ve başvuru anında geçmiş olduğu saptanan hastalar",
      "EKG'de klinik verilerin ve laboratuvarın desteklemediği ST elevasyonu ile başvuran hastalar"
    ],
    "correctAnswer": "Şiddetli ve uzun süreli anjinal ağrı ile başvuran ve EKG'sinde yeni gelişmiş sol dal bloku bulunan hastalar"
  },
  {
    "qNumber": "56",
    "question": "Seksen sekiz yaşındaki erkek hasta akut anteriyor miyokard infarktüsü nedeniyle yatırılıyor. Reperfüzyon tedavisi kriterlerine uygun olmadığından tıbbi tedaviyle takip edilirken 4. gün hastanın genel durumu aniden bozuluyor. Kalp yetmezliği ve şok tablosu gelişiyor. Muayenesinde mezokardiyak odakta daha önce duyulmayan pansistolik üfürüm duyuluyor ve palpasyonla tril alınıyor. Bu hastada miyokard infarktüsü sonrası gelişen en olası komplikasyon aşağıdakilerden hangisidir?",
    "options": [
      "Ventriküler septum rüptürü",
      "Akut pulmoner emboli",
      "Ventriküler anevrizma",
      "Akut perikardit",
      "Serbest duvar rüptürü"
    ],
    "correctAnswer": "Ventriküler septum rüptürü"
  },
  {
    "qNumber": "57",
    "question": "Yetmiş beş yaşında diyabetik hasta, akut miyokart Infarktüsü nedeniyle acil koroner anjiografiye alınıyor. Hastanın fizik muayenesinde, tansiyon arteriyel 80/50 mmHg, nabız düzenli, 50 atım/dakika ve boyun venöz dolgunluğu tespit ediliyor. Yapılan koroner anjiografisinde sağ koroner arterin proximalden tıkalı olduğu görülüyor. Sol koroner arterlerde patoloji saptanmıyor. Bu hastanın elektrokardiyografisinde aşağıdaki bulgulardan hangisi beklenmez?",
    "options": [
      "V 2-4'de ST elevasyonu",
      "D2, D3 ve aVF'de ST elevasyonu",
      "V 4R'de ST elevasyonu",
      "Sinüs bradikardisi",
      "V 1-3'te ST depresyonu"
    ],
    "correctAnswer": "V 2-4'de ST elevasyonu"
  },
  {
    "qNumber": "58",
    "question": "ST elevasyonsuz akut koroner sendrom tanısı alan hastalarda aşağıdaki durumların hangisinde tanıdan 2 saat icinde perkutan koroner işlem yapılması gerekmez?",
    "options": [
      "GRACE risk skoru >140 olması",
      "Akut mitral yetmezliği gelişmesi",
      "Ventriküler fibrilasyon gelişmesi",
      "Kardiyojenik şok tablosu",
      "EKG'de > 6 derivasyonda > 1 mm ST çökmesi ile beraber AVR ve/veya v1' de elevasyon izlenmesi"
    ],
    "correctAnswer": "GRACE risk skoru >140 olması"
  },
  {
    "qNumber": "59",
    "question": "İnfektif endokardit ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokardit gelişimi açısından yüksek risklidir",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir.",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardiyografi çoğunlukla yeterli olmaktadır",
      "Kan kültüründe herhangi bir mikrabiyal ajanın üremesi majör kriter olarak kabul edilir",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır"
    ],
    "correctAnswer": "Kalp pili olan hastalar endokardit gelişimi açısından yüksek risklidir"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdakilerden hangisi akut perikardit düşünülen hastada öncelikle istenmesi gereken tetkiklerden değildir?",
    "options": [
      "Transōzofageal ekokardiyografi",
      "Akciğer grafisi",
      "Transtorasik ekokardiyografi",
      "Elektrokardiyografi",
      "Inflamasyon belirteçleri (Sedim, CRP) ve kardiyak belirteçler (troponin)"
    ],
    "correctAnswer": "Transōzofageal ekokardiyografi"
  },
  {
    "qNumber": "61",
    "question": "Yeni tanı almış genç hipertansif bayanda aşağıdakilerden hangisine başlangıçta bakmazsınız?",
    "options": [
      "Renal dopler ultrasonografi",
      "Açlık kan şekeri",
      "Kreatinin",
      "Lipid paneli",
      "Kan sayımı"
    ],
    "correctAnswer": "Renal dopler ultrasonografi"
  },
  {
    "qNumber": "62",
    "question": "Primer hipertansiyon için hangisi yanlıştır?",
    "options": [
      "Hastalarının %10'dan azında belirgin bir etyoloji bulunamaz.",
      "Sebebi multifaktöryeldir.",
      "Genetik faktörlere bir çok çevresel faktörün eklenmesiyle ortaya çıkar.",
      "Fizyopatolojisinde tuz kullanımının önemli rolü vardır.",
      "Hastalarının %90'dan fazlasında belirgin bir etyoloji bulunamaz."
    ],
    "correctAnswer": "Hastalarının %10'dan azında belirgin bir etyoloji bulunamaz."
  },
  {
    "qNumber": "63",
    "question": "EKG üzerinde işaretlenmiş yerlere denk gelen kalp sesleri hangi şıkta doğru olarak verilmiştir?",
    "options": [
      "3 numara S3",
      "1 numara S1",
      "2 numara S3",
      "4 numara S2",
      "2 numara S4"
    ],
    "correctAnswer": "3 numara S3"
  },
  {
    "qNumber": "64",
    "question": "Aşağıdaki ilaçlardan hangisinin yan etkisi EKG ile tespit edilemez?",
    "options": [
      "Empagliflozin (SGLT21)",
      "Metoprolol",
      "Amiodarone",
      "Digoxin",
      "Spironolakton"
    ],
    "correctAnswer": "Empagliflozin (SGLT21)"
  },
  {
    "qNumber": "65",
    "question": "Aşağıdaki durumlardan hangisinde geniş QRS İzlenmez?",
    "options": [
      "Ortodromik Atriyoventriküler taşikardi (AVRT)",
      "Ventriküler Taşikardi",
      "Sol dal bloğu",
      "Sağ ventrikül Pacemaker ritmi",
      "Sağ dal bloğu"
    ],
    "correctAnswer": "Ortodromik Atriyoventriküler taşikardi (AVRT)"
  },
  {
    "qNumber": "66",
    "question": "Preload ve afterload kavramları ile ilgili olarak hangisi yanlıstır?",
    "options": [
      "Arteryel hipertansiyon preload artışının en önemli nedenidir.",
      "İleri aort darlığında afterload artar.",
      "İleri mitral yetersizlik preload artışına neden olur.",
      "Preloadun yüksek olması kalp yetersizliğini kötüleştirir.",
      "Arteriyel vazodilatasyon afterloudu, venöz vazodilatasyon preloadu azaltır."
    ],
    "correctAnswer": "Arteryel hipertansiyon preload artışının en önemli nedenidir."
  },
  {
    "qNumber": "67",
    "question": "Kalp yetersizliğinde kullanılan yeni ilaçlardan hangisinin etki mekanizması ağırlıklı olarak diürez ile ilgilidir?",
    "options": [
      "SGLT inhibitörleri",
      "Ivabradin",
      "Levosimendan",
      "Sacubutril (Neprilisin inhibitörü) valsartan kombinasyonu",
      "Milrinon"
    ],
    "correctAnswer": "SGLT inhibitörleri"
  },
  {
    "qNumber": "68",
    "question": "Aşağıdakilerden hangisinin ani kardiyak ölümü önlemede rolü yoktur?",
    "options": [
      "Amiodarone",
      "Metoprolol",
      "Spironolakton",
      "Intrakardiyak defibrilatör (ICD)",
      "Ablasyon tedavisi"
    ],
    "correctAnswer": "Amiodarone"
  },
  {
    "qNumber": "69",
    "question": "Tekrarlayan senkopla başvuran bir hastada anemnezdeki hangi özellik ileri inceleme gerektirmevebilir?",
    "options": [
      "Senkopların uzun süre ayakta durunca olması",
      "Öncesinde göğüs ağrısının eşlik etmesi",
      "Kasılma ve idrar kaçırma eşlik etmesi",
      "Senkop ataklarının eforla birlikte olması",
      "Ailede ani kardiyak ölüm öyküsü olması"
    ],
    "correctAnswer": "Senkopların uzun süre ayakta durunca olması"
  },
  {
    "qNumber": "70",
    "question": "Ani kardiyak ölüm ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Genç hastalarda daha sık görülmektedir.",
      "Erişkinlerde en yaygın neden koroner arter hastalığıdır.",
      "Gençlerde en yaygın nedenler kardiyomiyopatiler ve primer ileti bozukluklarıdır.",
      "Kardiyak arrest sonrası sağ kalan tüm hastalara mutlaka sekonder koruma ICD implantasyonu yapılmalıdır.",
      "Brugada sendromunda tipik EKG bulgulan her zaman görülmeyebilir."
    ],
    "correctAnswer": "Genç hastalarda daha sık görülmektedir."
  },
  {
    "qNumber": "71",
    "question": "Aşağıdaki tedavilerden hangisinin hipertansif akciğer ödemi ile başvuran bir hastada kullanılması yanlıştır?",
    "options": [
      "Dobutamin",
      "Furosemid",
      "Perlinganit",
      "Oksijen",
      "Dilüe Morfin"
    ],
    "correctAnswer": "Dobutamin"
  },
  {
    "qNumber": "72",
    "question": "Aşağıdaki göğüs ağrısı özelliklerinden hangisi unstabil anjina karakterindedir?",
    "options": [
      "Istirahatle de olması",
      "Üç aydır aynı şiddette olması",
      "Nitratla rahatlaması",
      "Beş dakikadan kısa sürmesi",
      "Nefes alıp verirken artması"
    ],
    "correctAnswer": "Istirahatle de olması"
  },
  {
    "qNumber": "73",
    "question": "Aşağıdaki kapak hastalıkları muayene bulgularından hangisi yanlıstır?",
    "options": [
      "Aort darlığında birinci kalp sesinin şiddet artar.",
      "Aort yetmezliğinde erken diastolik üfürüm duyulur.",
      "Mitral yetmezliğinde pansistolik üfürüm duyulur.",
      "Mitral darlığında erken diastolde mitral kapak açılma sesi duyulur.",
      "Aort darlığında ikinci kalp sesinde paradoks çiftleşme olur."
    ],
    "correctAnswer": "Aort darlığında birinci kalp sesinin şiddet artar."
  },
  {
    "qNumber": "74",
    "question": "Aşağıdakilerden hangisi aort kapak hastalıkları için yanlıştır?",
    "options": [
      "Orta yaş grubunda en sık aort darlığı sebebi kapağın romatizmal tutulumudur.",
      "Aort yetmezliğinde sol ventrikülde egzantrik hipertrofi olur.",
      "Aort darlığında yavaş yükselen düşük amplitüdlü nabız görülür.",
      "Aort yetmezliğinde periferik nabız bulguları görülür.",
      "Semptomatik ileri aort darlığında ilk tedavi seçeneği cerrahi kapak replasmanıdır."
    ],
    "correctAnswer": "Orta yaş grubunda en sık aort darlığı sebebi kapağın romatizmal tutulumudur."
  },
  {
    "qNumber": "75",
    "question": "Aşağıdakilerden hangisi mitral darlığı için yanlıştır?",
    "options": [
      "Sinüs ritminde olan hastalarda oral antikoagülan kullanılmalıdır.",
      "Birinci kalp sesinin şiddeti artar.",
      "Semptomatik ileri mitral darlığında ilk tedavi seçeneği mitral balon valvuloplastidir.",
      "Sol atriyumun laringeal sinire baskısı sonucu ses kısıklığına neden olabilir.",
      "En sık sebebi mitral kapağın romatizmal tutulumudur."
    ],
    "correctAnswer": "Sinüs ritminde olan hastalarda oral antikoagülan kullanılmalıdır."
  },
  {
    "qNumber": "76",
    "question": "Aşağıdaki ritm bozukluklarından hangisinde Beta Bloker bir ilaçla tedavi önerilmez ?",
    "options": [
      "ANTIDROMİK AVRT",
      "AVNRT",
      "SİNÜS TAŞİKARDİSİ",
      "ATRIAL TAŞİKARDİ",
      "ORTODROMİK AVRT"
    ],
    "correctAnswer": "ANTIDROMİK AVRT"
  },
  {
    "qNumber": "77",
    "question": "Sinüs taşikardisinin tedavisi ile ilgili görüşlerden hangisinin öncelikle yapılması gerekir?",
    "options": [
      "Reversibl sebeplerin düzeltilmesi",
      "Beta bloker verilmesi",
      "Kalsiyum kanal blokerlerinin verilmesi",
      "Ivabradin verilmesi",
      "Ablasyon yapılması"
    ],
    "correctAnswer": "Reversibl sebeplerin düzeltilmesi"
  },
  {
    "qNumber": "78",
    "question": "AVNRT 'li bir hastada P-QRS arasında nasıl bir ilişki vardır?",
    "options": [
      "P dalgası QRS in hemen önünde veya hemen arkasında olup QRS 'in şeklini bozabilir veya QRS in İçinde kalıp görülmeyebilir",
      "P dalgası QRS 'In 0.12 sn önünde lokalize olması gereklidir. QRS 'in şeklini bozmamalıdır",
      "P dalgası QRS 'in arkasında T dalgası üstünde lokalize olması gereklidir ve T dalgasının şeklini bozmalıdır..",
      "P dalgası mutlaka QRS 'in içinde lokalize olup görülmemelidir. QRS 'in şeklini bozmamalıdır.",
      "P dalgası QRS 'den uzakta T dalgası civarında olması beklenir. T dalgasının şeklini bozmamalıdır."
    ],
    "correctAnswer": "P dalgası QRS in hemen önünde veya hemen arkasında olup QRS 'in şeklini bozabilir veya QRS in İçinde kalıp görülmeyebilir"
  },
  {
    "qNumber": "79",
    "question": "QT mesafesi uzamış olan bir hastada gelişen aritmi hangisidir?",
    "options": [
      "Torsades pointes VT",
      "Atriyal taşikardi",
      "1. derece av blok",
      "Atriyal fibrilasyon",
      "AVNRT"
    ],
    "correctAnswer": "Torsades pointes VT"
  },
  {
    "qNumber": "80",
    "question": "Hangi atriyal fibrilasyonlu hasta grubunda kardiyoversiyon ilk seçilecek tedavi şeklidir?",
    "options": [
      "yeni başlayan ve hemodinamik olarak dekompanzasyon bulguları gösteren Af li hasta",
      "bir yıldan beri devam eden nefes darlığı ve tansiyon yüksekliği ile gelen Af li hasta",
      "Protez kapak ameliyatlı olan 10 yıldan beri hız kontrollü Af lu hastanın ortalama kalp hızının 130 'a çıkması ve hastanın halsizlik şikayetinin gelişmesi üzerine acile gelmesi. Acilde yapılan muayenede hasta normotansifdir.",
      "paroksismal Af nedeniyle takipte olan hastanın geldiği acil serviste yapılan muayenesinde taşiaritmi dışında herhangi bir bulguya rastalnmaması",
      "persistan Af tanısı alan ve digoksin kullanan bir hastada gelişen taşikardinin ve bradikardinin eşlik ettiği yeni bir ritmin ortaya çıkması. Hasta bulantı ve iştahsızlık dışında hemodinamik olarak rahattır.."
    ],
    "correctAnswer": "yeni başlayan ve hemodinamik olarak dekompanzasyon bulguları gösteren Af li hasta"
  },
  {
    "qNumber": "81",
    "question": "Acil servise çarpıntı ve baygınlık şikayeti ile başvuran hastanın ritim trasesi aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Yavaş ventrikül cevaplı atrial fibrilasyon",
      "İdiyoventriküler ritim",
      "Sinoatrial blok",
      "AV tam blok",
      "Mobitz tip 1 AV blok"
    ],
    "correctAnswer": "Yavaş ventrikül cevaplı atrial fibrilasyon"
  },
  {
    "qNumber": "82",
    "question": "Aşağıdakilerden hangisi venöz sistem hastalıkları ile ilgili yanlış bir ifadedir?",
    "options": [
      "Venöz yetmezlik etiyolojisinde obstrüksiyon ön plana çıkmaktadır.",
      "Venöz sistem hastalıklarında CEAP sınıflaması kullanılmaktadır.",
      "Venöz yetmezliği olan hastalarda yürüme egzersizleri önemlidir.",
      "Venöz yetmezliği olan hastalarda varis çorabı ve medikal tedavi eş zamanlı verilmesi uygundur.",
      "Konjenital venöz yetmezlik daha az sıklıkta görülür."
    ],
    "correctAnswer": "Venöz yetmezlik etiyolojisinde obstrüksiyon ön plana çıkmaktadır."
  },
  {
    "qNumber": "83",
    "question": "Sol alt ekstremitesinde ani başlayan soğukluk, solukluk ve ağrı nedeniyle 6 saat sonra ameliyata alınan hastanın dolaşımı yeniden sağlanıyor. Bu hastada etyolojiye yönelik öncelikle hangi incelemenin yapılması gereklidir?",
    "options": [
      "Ekokardiyografi",
      "Periferik anjiyografi",
      "Aortografi",
      "Kardiak sintigrafi",
      "Koroner anjiyografi"
    ],
    "correctAnswer": "Ekokardiyografi"
  },
  {
    "qNumber": "84",
    "question": "Doğumdan itibaren ciltte renk değişikliği şeklinde görülen, yaşla birlikte giderek artan, süngerimsi, üzerine basmakla küçülen, içinde flebolit denilen kalsiyum taşları olan konjenital vasküler lezyon aşağıdaki seçeneklerden hangisidir?",
    "options": [
      "Venöz malformasyon",
      "Hemanjioma",
      "Lenfanjioma",
      "Kapiller malformasyon",
      "Arteriyovenöz malformasyon"
    ],
    "correctAnswer": "Venöz malformasyon"
  },
  {
    "qNumber": "85",
    "question": "Kırk beş yaşında erkek hasta sol alt karın bölgesinden kesici alet yaralanması ile getiriliyor. Batında distansiyon var. Sol femoral ve distal nabızlar alınamıyor. Ekstremite soğuk ve soluk. Uyluk üst bölgesinde şişlik ve ekimoz mevcut. TA: 80/60mmHg, Nabız: 117/dk. Bu hastada yapılması gereken ilk işlem nedir?",
    "options": [
      "Damar yolu, hemogram ve kan grubu tayini",
      "Ameliyathaneye haber verilmesi",
      "Vital bulguların incelenmesi",
      "BT anjiyografi",
      "Adli işlemlerin yapılması"
    ],
    "correctAnswer": "Damar yolu, hemogram ve kan grubu tayini"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdaki seçeneklerden hangisi derin ven trombozunun belirti ve bulgularından biri değildir?",
    "options": [
      "Corona flebetika",
      "Homans belirtisi",
      "Ekstremitede çap artışı",
      "Ekstremitede siyanotik renk değişikliği",
      "Ağrı"
    ],
    "correctAnswer": "Corona flebetika"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdaki seçeneklerden hangisi kronik tıkayıcı periferik arter hastalığının güncel tedavi yöntemlerinden değildir?",
    "options": [
      "Embolektomi",
      "Endarterektomi",
      "Bypass cerrahisi",
      "Stent anjiyoplasti",
      "Kateter aterektomi"
    ],
    "correctAnswer": "Embolektomi"
  },
  {
    "qNumber": "88",
    "question": "Bir periferik arter hastasında hangi belirti veya bulgunun olması onun ileri evre bir hasta olduğunun göstergesidir?",
    "options": [
      "İstirahat ağrısı olması",
      "Kladikasyo mesafesinin 200 metrenin altına düşmesi",
      "Trofik bozukluklar görülmesi",
      "Bacak/ kol indeksinin 1'in altına düşmesi",
      "Nabızların alınmıyor olması"
    ],
    "correctAnswer": "İstirahat ağrısı olması"
  },
  {
    "qNumber": "89",
    "question": "Aortanın herhangi bir bölgesinin anevrizmatik kabul edilebilmesi için çapının en az ne kadar artmış olması gerekir?",
    "options": [
      "%50",
      "%15",
      "%10",
      "%5",
      "%1,5"
    ],
    "correctAnswer": "%50"
  },
  {
    "qNumber": "90",
    "question": "Tip A Aort diseksiyonlarında en uygun tedavi yöntemi hangisidir?",
    "options": [
      "Acil cerrahi girişim yapılmalıdır",
      "Cerrahi girişim öncesinde mümkünse Perkütan girişim denenmelidir",
      "Semptom yoksa medikal tedavi ile devam edilmelidir",
      "TAVI yapılmalıdır",
      "Endovasküler girişim yapılmalıdır"
    ],
    "correctAnswer": "Acil cerrahi girişim yapılmalıdır"
  },
  {
    "qNumber": "91",
    "question": "Çoklu Damar koroner arter hastalığı olan semptomatik, diyabetik bir hastada ilk seçenek tedavi hangisi olmalıdır?",
    "options": [
      "Koroner bypass ameliyatı",
      "Perkūtan koroner girişim",
      "Medikal tedavi",
      "Periferik bypass ameliyatı",
      "Ekstrakorporeal membran oksijenizasyonu"
    ],
    "correctAnswer": "Koroner bypass ameliyatı"
  },
  {
    "qNumber": "92",
    "question": "En sık VCSS sebebi aşağıdakilerden hangisidir?",
    "options": [
      "Bronş kanseri",
      "Aort anevrizması",
      "Tüberküloz",
      "Marfan sendromu",
      "Histoplazmozis"
    ],
    "correctAnswer": "Bronş kanseri"
  },
  {
    "qNumber": "93",
    "question": "Aşağıdakilerden hangisi kardiyak tamponat kliniği İçinde yer almaz?",
    "options": [
      "Öksürükle boyun ve kollara yayılan ağrı",
      "Pulsus paradoksus",
      "Nabız basıncında daralma",
      "Taşikardi",
      "Hepatik konjesyon"
    ],
    "correctAnswer": "Öksürükle boyun ve kollara yayılan ağrı"
  },
  {
    "qNumber": "94",
    "question": "Erişkin travmatik kot fraktürü olgularında aşağıdakilerden hangisi cerrahi endikasyonlardan değildir?",
    "options": [
      "4 veya daha fazla kot fraktürü",
      "Kırık uçlarının uygun birleşememesine bağlı analjeziğe dirençli ağrı olması",
      "Göğüs duvar bütünlüğünde ağır derecede bozulma",
      "Masif hemotoraks nedeniyle toraks cerrahisi yapılacak olgular",
      "Yelken göğüs ve buna bağlı solunum yetmezliği oluşan olgularda uzamış mekanik ventilatör süresi"
    ],
    "correctAnswer": "4 veya daha fazla kot fraktürü"
  },
  {
    "qNumber": "95",
    "question": "Özofagus kanseri ameliyatı sonrasında rekonstrüksiyon için en iyi seçenek organ hangisidir?",
    "options": [
      "Mide",
      "Doudenum",
      "Jejunum",
      "Cilt fiebi",
      "Serbest jejunal greft"
    ],
    "correctAnswer": "Mide"
  },
  {
    "qNumber": "96",
    "question": "Brakiyal pleksus invazyonu toraks görüntüleme yöntemlerinden hangisi ile en başarılı şekilde değerlendirilir?",
    "options": [
      "MRG",
      "BT",
      "USG",
      "Akciğer grafisi",
      "Floroskopi"
    ],
    "correctAnswer": "MRG"
  },
  {
    "qNumber": "97",
    "question": "BT'de sağ üst lob apikoposteriorda ince düzensiz duvarlı İçerisinde sıvı olmayan kavite ve çevresinde asiner ve sentrilobüler nodüler lezyonlar İzlenmektedir. Radyolojik tanı nedir?",
    "options": [
      "Tüberküloz",
      "Yassı hücreli ca",
      "Mantar",
      "Abse",
      "Kist hidatik"
    ],
    "correctAnswer": "Tüberküloz"
  },
  {
    "qNumber": "98",
    "question": "Adenokarsinomun radyolojik görünümü ile ilgili hangisi vanlıstır?",
    "options": [
      "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür.",
      "En erken dönem atipik adenomoid hiperplazidir",
      "Adenoma karsinoma insutu solid komponenti olmayan 3 Cm'den küçük buzlu cam nodülüdür",
      "Minimal invaziv adenokarsinomda buzlu cam nodülü 3 cm'den küçüktür",
      "Invaziv müsinöz adenokarsinom multifokal olabilir"
    ],
    "correctAnswer": "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür."
  },
  {
    "qNumber": "99",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinözlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11. kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "100",
    "question": "Çok uzun etkili beta2 mimetiklerin rutin uygulama saatleri nedir?",
    "options": [
      "24 saatte bir",
      "12 saatte bir",
      "18 saatte bir",
      "36 saatte bir",
      "48 saatte bir"
    ],
    "correctAnswer": "24 saatte bir"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
