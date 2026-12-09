import {
  DailyWisdom,
  McqQuestion,
  TopicSection,
  WrittenQuestion,
} from '../types';

export const DEFAULT_DAILY_WISDOM: DailyWisdom[] = [
  {
    id: 'w1',
    theme: 'Namazın Önemi',
    ayahText: 'Namazı dosdoğru kılın, zekâtı verin ve rükû edenlerle birlikte rükû edin.',
    ayahSource: 'Bakara Suresi, 43. Ayet',
    hadithText: 'Namaz dinin direğidir.',
    hadithSource: 'Tirmizî, Îmân, 8',
    childLesson:
      'Bir çadırı ayakta tutan en sağlam şey direğidir. Namaz da kalbimizi ve güzel davranışlarımızı her gün ayakta tutar.',
  },
  {
    id: 'w2',
    theme: 'Temizlik ve Abdest',
    ayahText: 'Şüphesiz Allah çok tövbe edenleri sever, çok temizlenenleri sever.',
    ayahSource: 'Bakara Suresi, 222. Ayet',
    hadithText: 'Temizlik imanın yarısıdır.',
    hadithSource: 'Müslim, Tahâret, 1',
    childLesson:
      'Namaza durmadan önce abdest alırken sadece ellerimizi ve yüzümüzü değil, kötü sözlerden ve kırıcı davranışlardan kalbimizi de temizleriz.',
  },
  {
    id: 'w3',
    theme: 'Vakit Bilinci',
    ayahText: 'Şüphesiz namaz, müminlere vakitleri belirlenmiş bir farzdır.',
    ayahSource: 'Nisâ Suresi, 103. Ayet',
    hadithText: 'Allah katında amellerin en sevimlisi, vaktinde kılınan namazdır.',
    hadithSource: 'Buhârî, Mevâkît, 5',
    childLesson:
      'Günün beş vakti bize zamanı planlamayı öğretir. Dersimizi, oyunumuzu ve dinlenmemizi vakitlere göre düzenleriz.',
  },
  {
    id: 'w4',
    theme: 'Sabır ve Huzur',
    ayahText: 'Sabır ve namaz ile Allah’tan yardım isteyin.',
    ayahSource: 'Bakara Suresi, 45. Ayet',
    hadithText: 'Kulun Rabbine en yakın olduğu an secde anıdır.',
    hadithSource: 'Müslim, Salât, 215',
    childLesson:
      'Sınav öncesi heyecanlandığında veya zor bir gün geçirdiğinde derin bir nefes alıp dua ve namazla kalbine huzur çağırabilirsin.',
  },
  {
    id: 'w5',
    theme: 'Birlik ve Cemaat',
    ayahText: 'İyilik ve takva (Allah’a karşı gelmekten sakınma) üzere yardımlaşın.',
    ayahSource: 'Mâide Suresi, 2. Ayet',
    hadithText: 'Cemaatle kılınan namaz, tek başına kılınan namazdan yirmi yedi derece daha faziletlidir.',
    hadithSource: 'Buhârî, Ezân, 30',
    childLesson:
      'Camide veya ailece omuz omuza saf tutmak bize kardeşliği, eşitliği ve birlikte hareket etmeyi öğretir.',
  },
  {
    id: 'w6',
    theme: 'Güzel Ahlak ve Doğruluk',
    ayahText: 'Muhakkak ki namaz, hayâsızlıktan ve kötülükten alıkoyar.',
    ayahSource: 'Ankebût Suresi, 45. Ayet',
    hadithText: 'Sizin en hayırlınız, ahlakı en güzel olanınızdır.',
    hadithSource: 'Buhârî, Edeb, 38',
    childLesson:
      'Günde beş kez Allah’ın huzuruna çıkan bir çocuk; arkadaşlarına yalan söylemez, kimseyi incitmez ve sözünde durur.',
  },
  {
    id: 'w7',
    theme: 'Anne Babaya Saygı',
    ayahText: 'Anne ve babaya iyi davranın.',
    ayahSource: 'İsrâ Suresi, 23. Ayet',
    hadithText: 'Allah’ın rızası anne ve babanın rızasındadır.',
    hadithSource: 'Tirmizî, Birr, 3',
    childLesson:
      'Namazlarımızın sonunda ettiğimiz "Rabbenağfirlî" duasında kendimizle birlikte anne ve babamız için de af ve iyilik dileriz.',
  },
  {
    id: 'w8',
    theme: 'Şükür ve Teşekkür',
    ayahText: 'Eğer şükrederseniz elbette size nimetimi artırırım.',
    ayahSource: 'İbrâhîm Suresi, 7. Ayet',
    hadithText: 'İnsanlara teşekkür etmeyen, Allah’a da şükretmiş olmaz.',
    hadithSource: 'Ebû Dâvûd, Edeb, 11',
    childLesson:
      'Namaz, sağlığımız, ailemiz, aklımız ve sahip olduğumuz her güzel nimet için Rabbimize sunduğumuz en güzel teşekkürdür.',
  },
  {
    id: 'w9',
    theme: 'Cuma Günü ve Kardeşlik',
    ayahText: 'Ey iman edenler! Cuma günü namaz için çağrı yapıldığında Allah’ı anmaya koşun.',
    ayahSource: 'Cuma Suresi, 9. Ayet',
    hadithText: 'Üzerine güneş doğan en hayırlı gün cuma günüdür.',
    hadithSource: 'Müslim, Cum’a, 17',
    childLesson:
      'Cuma günü temiz giyinmek, selamlaşmak ve büyüklerimizle bayram havasında buluşmak haftamıza bereket katar.',
  },
  {
    id: 'w10',
    theme: 'Dua ve Samimiyet',
    ayahText: 'Kullarım sana beni sorduğunda, şüphesiz ben çok yakınım; bana dua ettiğinde dua edenin duasına karşılık veririm.',
    ayahSource: 'Bakara Suresi, 186. Ayet',
    hadithText: 'Dua ibadetin özüdür.',
    hadithSource: 'Tirmizî, Deavât, 1',
    childLesson:
      'Allah bizi her zaman duyar. Namazda okuduğumuz sureler ve secdedeki sessiz dualarımız en samimi konuşmalarımızdır.',
  },
  {
    id: 'w11',
    theme: 'Merhamet ve Nezaket',
    ayahText: 'Rabbim, beni ve soyumdan gelecekleri namazını dosdoğru kılanlardan eyle.',
    ayahSource: 'İbrâhîm Suresi, 40. Ayet',
    hadithText: 'Merhamet etmeyene merhamet olunmaz.',
    hadithSource: 'Buhârî, Edeb, 18',
    childLesson:
      'İbadet kalbimizi yumuşatır; sokaktaki hayvanlara, arkadaşlarımıza ve küçüklerimize şefkatle yaklaşmamızı sağlar.',
  },
  {
    id: 'w12',
    theme: 'İlim ve Çalışkanlık',
    ayahText: 'De ki: Hiç bilenlerle bilmeyenler bir olur mu?',
    ayahSource: 'Zümer Suresi, 9. Ayet',
    hadithText: 'İlim öğrenmek her Müslümana farzdır.',
    hadithSource: 'İbn Mâce, Mukaddime, 17',
    childLesson:
      'Dinimizi ve namazımızı doğru öğrenmek için okumak, araştırmak ve derslerimize özen göstermek de çok değerli bir ibadettir.',
  },
  {
    id: 'w13',
    theme: 'Secde ve Alçakgönüllülük',
    ayahText: 'Rabbine secde et ve yaklaş.',
    ayahSource: 'Alak Suresi, 19. Ayet',
    hadithText: 'Kim Allah rızası için alçakgönüllü olursa Allah onu yükseltir.',
    hadithSource: 'Müslim, Birr, 69',
    childLesson:
      'Secdede alnımızı yere koyduğumuzda kibirlenmemeyi, her zaman nazik ve mütevazı olmayı hatırlarız.',
  },
  {
    id: 'w14',
    theme: 'Güzel Söz ve Selam',
    ayahText: 'İnsanlara güzel söz söyleyin.',
    ayahSource: 'Bakara Suresi, 83. Ayet',
    hadithText: 'Aranızda selamı yaygınlaştırın ki birbirinizi sevesiniz.',
    hadithSource: 'Müslim, Îmân, 93',
    childLesson:
      'Namazın sonunda sağa ve sola "Esselâmü aleyküm ve rahmetullah" diyerek herkese barış ve esenlik dileriz.',
  },
];

export function getTodaysWisdom(pool: DailyWisdom[], offsetDays = 0): {
  wisdom: DailyWisdom;
  dateLabel: string;
  dayIndex: number;
} {
  const safePool = pool.length > 0 ? pool : DEFAULT_DAILY_WISDOM;
  const target = new Date();
  target.setDate(target.getDate() + offsetDays);
  const startOfYear = new Date(target.getFullYear(), 0, 0);
  const diff = target.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  const index = ((dayOfYear % safePool.length) + safePool.length) % safePool.length;
  const dateLabel = target.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  });
  return {
    wisdom: safePool[index],
    dateLabel,
    dayIndex: index + 1,
  };
}

export const TOPIC_SECTIONS: TopicSection[] = [
  {
    id: 't1',
    order: '01',
    title: 'Namaz İbadeti ve Önemi',
    subtitle: 'Müminin miracı, günün manevi molası',
    summary:
      'Namaz; akıllı ve ergenlik çağına ulaşmış her Müslümana günde beş vakit farz kılınan, belirli söz ve hareketlerden oluşan temel ibadettir. İslam’ın beş şartından biridir.',
    keyPoints: [
      {
        title: 'Allah ile Bağ Kurmak',
        detail:
          'Namazda Kur’an okur, hamd eder ve dua ederiz. İnsanı kötülüklerden uzaklaştırır ve kalbe huzur verir.',
      },
      {
        title: 'Zaman Disiplini Kazandırır',
        detail:
          'Sabah, öğle, ikindi, akşam ve yatsı vakitleri günü düzenli planlamamızı ve vaktin kıymetini bilmemizi sağlar.',
      },
      {
        title: 'Temizlik ve Birlik Bilinci',
        detail:
          'Namaz öncesi abdest bedeni temiz tutar; cemaatle kılınan namaz ise toplumda sevgi ve kardeşliği güçlendirir.',
      },
    ],
    checkQuestion: {
      question: 'Aşağıdakilerden hangisi namazın insana kazandırdıklarından biri değildir?',
      options: [
        'Zamanı planlama ve disiplin alışkanlığı',
        'Temizlik ve düzen bilinci',
        'Sadece hafta sonları sosyalleşme',
        'Kötülüklerden uzaklaşıp manevi huzur bulma',
      ],
      correctIndex: 2,
      feedback:
        'Doğru! Namaz haftada bir değil günde beş vakit kılınır ve hayatımızın tamamına disiplin, temizlik ve huzur katar.',
    },
  },
  {
    id: 't2',
    order: '02',
    title: 'Namaza Hazırlık: Abdest ve Teyemmüm',
    subtitle: 'Bedeni ve gönlü ibadete hazırlayan temizlik',
    summary:
      'Namaz kılabilmek için maddi ve manevi temizlik gerekir. Su bulunduğunda abdest alırız; su bulunmadığında veya sağlık sebebiyle su kullanılamadığında temiz toprakla teyemmüm ederiz.',
    keyPoints: [
      {
        title: 'Abdestin 4 Farzı',
        detail:
          '1) Yüzü yıkamak, 2) Elleri dirseklerle beraber yıkamak, 3) Başın dörtte birini meshetmek, 4) Ayakları topuklarla beraber yıkamak.',
      },
      {
        title: 'Teyemmümün Farzları',
        detail:
          'Niyet etmek ve iki kez temiz toprağa elleri vurarak ilkinde yüzü, ikincisinde kolları dirseklerle birlikte meshetmektir.',
      },
      {
        title: 'Gusül (Boy Abdesti)',
        detail:
          'Ağza su vermek, burna su çekmek ve bütün vücudu kuru yer kalmayacak şekilde yıkamaktır.',
      },
    ],
    abdestSteps: [
      'Niyet edilip Eûzü Besmele çekilir.',
      'Eller bileklere kadar üç kez yıkanır.',
      'Ağza ve burna üçer kez su verilir.',
      'Yüz üç kez yıkanır (Farz).',
      'Sağ ve sol kol dirseklerle beraber üçer kez yıkanır (Farz).',
      'Islak elle başın en az dörtte biri meshedilir (Farz), kulak ve ense temizlenir.',
      'Sağ ve sol ayak topuklarla beraber üçer kez yıkanır (Farz).',
    ],
    checkQuestion: {
      question: 'Aşağıdakilerden hangisi abdestin farzlarından biridir?',
      options: [
        'Ağza su vermek',
        'Kulakları meshetmek',
        'Yüzü yıkamak',
        'Eûzü Besmele çekmek',
      ],
      correctIndex: 2,
      feedback:
        'Harika! Yüzü yıkamak, kolları dirseklerle yıkamak, başı meshetmek ve ayakları topuklarla yıkamak abdestin 4 farzıdır.',
    },
  },
  {
    id: 't3',
    order: '03',
    title: 'Namazın Farzları (12 Farz)',
    subtitle: '6 Dışındaki Şartlar + 6 İçindeki Rükünler',
    summary:
      'Namazın geçerli olması için mutlaka yerine getirilmesi gereken 12 temel farz vardır. Bunların 6 tanesi namaza başlamadan önce (dışında), 6 tanesi ise namazın içinde yerine getirilir.',
    keyPoints: [
      {
        title: 'Dışındaki Farzlar (Namazın Şartları)',
        detail: 'Namaza başlamadan önce hazırlanması gereken kurallardır.',
      },
      {
        title: 'İçindeki Farzlar (Namazın Rükünleri)',
        detail: 'Namaza başladıktan sonra sırayla yaptığımız söz ve hareketlerdir.',
      },
    ],
    farzDis: [
      { name: 'Hadesten Taharet', meaning: 'Abdestsizlik durumunu gidermek (abdest veya gusül almak).' },
      { name: 'Necasetten Taharet', meaning: 'Bedenin, kıyafetin ve namaz kılınacak yerin temiz olması.' },
      { name: 'Setr-i Avret', meaning: 'Namazda örtülmesi gereken yerleri örtmek.' },
      { name: 'İstikbal-i Kıble', meaning: 'Kâbe’ye (kıble yönüne) dönmek.' },
      { name: 'Vakit', meaning: 'Kılınacak namazın vaktinin girmiş olması.' },
      { name: 'Niyet', meaning: 'Hangi namazı kılacağını kalben bilmek ve niyet etmek.' },
    ],
    farzIc: [
      { name: 'İftitah Tekbiri', meaning: 'Namaza başlarken "Allahu Ekber" demek.' },
      { name: 'Kıyam', meaning: 'Namazda ayakta durmak.' },
      { name: 'Kıraat', meaning: 'Namazda ayaktayken Kur’an’dan sure veya ayet okumak.' },
      { name: 'Rükû', meaning: 'Eller dizlere gelecek şekilde eğilmek.' },
      { name: 'Secde', meaning: 'Alın, burun, eller, dizler ve ayak parmaklarını yere koymak.' },
      { name: 'Kâde-i Ahîre (Son Oturuş)', meaning: 'Namazın sonunda Ettehiyyâtü okuyacak kadar oturmak.' },
    ],
    checkQuestion: {
      question: '"Namaza başlarken Allahu Ekber demek" namazın hangi farzıdır?',
      options: [
        'İstikbal-i Kıble (Dışındaki farz)',
        'İftitah Tekbiri (İçindeki farz)',
        'Kıraat (İçindeki farz)',
        'Hadesten Taharet (Dışındaki farz)',
      ],
      correctIndex: 1,
      feedback:
        'Tebrikler! İftitah Tekbiri namaza giriş tekbiridir ve namazın içindeki farzlarından (rükünlerinden) ilkidir.',
    },
  },
  {
    id: 't4',
    order: '04',
    title: 'Beş Vakit Namaz ve Rekât Tablosu',
    subtitle: 'Günlük 40 rekâtlık ibadet haritası',
    summary:
      'Günde beş vakit namaz vardır. Yatsı namazının ardından kılınan 3 rekâtlık Vitir namazı vacip olup toplam günlük rekât sayısı 40’tır. Her rekât kıyam, kıraat, rükû ve iki secdeden oluşur.',
    keyPoints: [
      {
        title: 'Farz ve Sünnet Ayrımı',
        detail:
          'Farz rekâtlar mutlaka kılınması gereken ana bölümdür. Sünnetler ise Peygamber Efendimizin (s.a.v.) düzenli kıldığı tamamlayıcı rekâtlardır.',
      },
      {
        title: 'Vitir Namazı (Vacip)',
        detail:
          'Yatsı namazından sonra kılınır, 3 rekâttır ve 3. rekâtta Kunut duaları okunur.',
      },
    ],
    rekatTable: [
      { prayer: 'Sabah Namazı', firstSunnah: 2, fard: 2, lastSunnah: 0, wajib: 0, total: 4, note: '2 sünnet + 2 farz' },
      { prayer: 'Öğle Namazı', firstSunnah: 4, fard: 4, lastSunnah: 2, wajib: 0, total: 10, note: '4 ilk sünnet + 4 farz + 2 son sünnet' },
      { prayer: 'İkindi Namazı', firstSunnah: 4, fard: 4, lastSunnah: 0, wajib: 0, total: 8, note: '4 sünnet + 4 farz' },
      { prayer: 'Akşam Namazı', firstSunnah: 0, fard: 3, lastSunnah: 2, wajib: 0, total: 5, note: 'Önce 3 farz, sonra 2 sünnet' },
      { prayer: 'Yatsı Namazı', firstSunnah: 4, fard: 4, lastSunnah: 2, wajib: 0, total: 10, note: '4 ilk sünnet + 4 farz + 2 son sünnet' },
      { prayer: 'Vitir Namazı', firstSunnah: 0, fard: 0, lastSunnah: 0, wajib: 3, total: 3, note: 'Vacip (Yatsıdan sonra kılınır)' },
    ],
    checkQuestion: {
      question: 'Önce farzı, sonra sünneti kılınan vakit namazı hangisidir?',
      options: ['Sabah Namazı', 'Öğle Namazı', 'Akşam Namazı', 'İkindi Namazı'],
      correctIndex: 2,
      feedback:
        'Doğru cevap Akşam Namazı! Akşam namazında vakit dar olduğu için önce 3 rekât farz, ardından 2 rekât sünnet kılınır.',
    },
  },
  {
    id: 't5',
    order: '05',
    title: 'Cuma, Bayram, Teravih ve Cenaze Namazları',
    subtitle: 'Özel zaman ve durumlarda kılınan namazlar',
    summary:
      'Beş vakit namazın dışında cemaatle veya özel zamanlarda kılınan önemli namazlar vardır. Bunların hükümleri (farz-ı ayn, farz-ı kifaye, vacip, sünnet) birbirinden farklıdır.',
    keyPoints: [
      {
        title: 'Hutbe ve Cemaat Şartı',
        detail: 'Cuma ve bayram namazları camide cemaatle kılınır ve hutbe okunur.',
      },
    ],
    specialPrayers: [
      {
        name: 'Cuma Namazı',
        ruling: 'Farz-ı Ayn (Cemaatle)',
        detail:
          'Cuma günleri öğle vaktinde kılınır. 4 ilk sünnet + 2 farz + 4 son sünnet (cemaatle farz öncesi hutbe okunur).',
      },
      {
        name: 'Bayram Namazları',
        ruling: 'Vacip',
        detail:
          'Ramazan ve Kurban Bayramı sabahlarında cemaatle kılınan 2 rekâtlık sevinç ve şükür namazıdır.',
      },
      {
        name: 'Teravih Namazı',
        ruling: 'Sünnet',
        detail:
          'Sadece Ramazan ayına özeldir. Yatsı namazından sonra genellikle 20 rekât olarak (2 veya 4 rekâtta bir selam verilerek) kılınır.',
      },
      {
        name: 'Cenaze Namazı',
        ruling: 'Farz-ı Kifaye',
        detail:
          'Vefat eden Müslüman kardeşimiz için ayakta kılınan bir dua namazıdır. Rükû ve secdesi yoktur; dört tekbirle kılınır.',
      },
    ],
    checkQuestion: {
      question: 'Rükû ve secdesi olmayan, ayakta dört tekbirle kılınan dua namazı hangisidir?',
      options: ['Teravih Namazı', 'Cenaze Namazı', 'Bayram Namazı', 'Vitir Namazı'],
      correctIndex: 1,
      feedback:
        'Çok iyi! Cenaze namazı vefat eden kişi için ayakta yapılan bir duadır; rükû ve secdesi bulunmaz.',
    },
  },
];

export const DEFAULT_MCQ_QUESTIONS: McqQuestion[] = [
  // ÖN TEST (10 Soru)
  {
    id: 'pre-1',
    testType: 'pre',
    topicTag: 'Namazın Önemi',
    question: 'İslam’ın beş temel şartından biri olan ve günde beş vakit kılınan ibadet hangisidir?',
    options: ['Oruç', 'Namaz', 'Zekât', 'Hac'],
    correctIndex: 1,
    explanation: 'Namaz, günde beş vakit kılınan ve dinin direği olarak nitelendirilen temel ibadettir.',
  },
  {
    id: 'pre-2',
    testType: 'pre',
    topicTag: 'Abdest',
    question: 'Aşağıdakilerden hangisi abdestin farzlarından biri DEĞİLDİR?',
    options: [
      'Yüzü yıkamak',
      'Başı meshetmek',
      'Ağza üç kez su vermek',
      'Ayakları topuklarla beraber yıkamak',
    ],
    correctIndex: 2,
    explanation: 'Ağza ve burna su vermek abdestin sünnetidir (guslün ise farzıdır).',
  },
  {
    id: 'pre-3',
    testType: 'pre',
    topicTag: 'Namazın Dışındaki Farzlar',
    question: 'Namaz kılarken Kâbe’ye doğru yönelmeye ne ad verilir?',
    options: ['Setr-i Avret', 'İstikbal-i Kıble', 'Necasetten Taharet', 'İftitah Tekbiri'],
    correctIndex: 1,
    explanation: 'İstikbal-i Kıble, namaz kılarken yüzümüzü kıble yönüne (Kâbe’ye) çevirmektir.',
  },
  {
    id: 'pre-4',
    testType: 'pre',
    topicTag: 'Namazın İçindeki Farzlar',
    question: 'Namazda ayaktayken Kur’an’dan ayet veya sure okumaya ne denir?',
    options: ['Kıyam', 'Kıraat', 'Rükû', 'Secde'],
    correctIndex: 1,
    explanation: 'Ayakta durmaya kıyam, ayaktayken Kur’an okumaya ise kıraat denir.',
  },
  {
    id: 'pre-5',
    testType: 'pre',
    topicTag: 'Rekâtlar',
    question: 'Sabah namazı toplam kaç rekâttır?',
    options: ['2 rekât', '4 rekât', '5 rekât', '8 rekât'],
    correctIndex: 1,
    explanation: 'Sabah namazı 2 rekât sünnet ve 2 rekât farz olmak üzere toplam 4 rekâttır.',
  },
  {
    id: 'pre-6',
    testType: 'pre',
    topicTag: 'Rekâtlar',
    question: 'Beş vakit namazdan hangisi sadece 5 rekâttır?',
    options: ['Sabah', 'Öğle', 'Akşam', 'İkindi'],
    correctIndex: 2,
    explanation: 'Akşam namazı 3 farz ve 2 sünnet olmak üzere toplam 5 rekâttır.',
  },
  {
    id: 'pre-7',
    testType: 'pre',
    topicTag: 'Teyemmüm',
    question: 'Su bulunmadığında temiz toprakla alınan manevi temizliğe ne ad verilir?',
    options: ['Gusül', 'Teyemmüm', 'Mesh', 'Kıraat'],
    correctIndex: 1,
    explanation: 'Su yoksa veya suya ulaşmak mümkün değilse temiz toprak veya toprak cinsinden şeylerle teyemmüm yapılır.',
  },
  {
    id: 'pre-8',
    testType: 'pre',
    topicTag: 'Özel Namazlar',
    question: 'Sadece Ramazan ayında yatsı namazından sonra kılınan sünnet namaz hangisidir?',
    options: ['Vitir Namazı', 'Cuma Namazı', 'Teravih Namazı', 'Bayram Namazı'],
    correctIndex: 2,
    explanation: 'Teravih namazı Ramazan ayına özel, yatsı namazından sonra kılınan sünnet bir namazdır.',
  },
  {
    id: 'pre-9',
    testType: 'pre',
    topicTag: 'Namazın Kılınışı',
    question: 'Namazı bitirirken sağa ve sola dönerek ne söylenir?',
    options: [
      'Sübhâneke',
      'Allahu Ekber',
      'Esselâmü aleyküm ve rahmetullah',
      'Elhamdülillah',
    ],
    correctIndex: 2,
    explanation: 'Namazın sonunda sağa ve sola selam verilirken "Esselâmü aleyküm ve rahmetullah" denir.',
  },
  {
    id: 'pre-10',
    testType: 'pre',
    topicTag: 'Namazın İçindeki Farzlar',
    question: 'Namazda alnı, burnu, elleri, dizleri ve ayak parmaklarını yere koyarak yapılan hareket hangisidir?',
    options: ['Rükû', 'Secde', 'Kıyam', 'Kâde-i Ahîre'],
    correctIndex: 1,
    explanation: 'Secde, kulun Rabbine en yakın olduğu ve yedi uzvun yere temas ettiği rükündür.',
  },

  // SON TEST (10 Soru)
  {
    id: 'post-1',
    testType: 'post',
    topicTag: 'Namazın Dışındaki Farzlar',
    question: 'Elbisenin, bedenin ve namaz kılınacak yerin görünür kirlerden temizlenmesine ne ad verilir?',
    options: ['Hadesten Taharet', 'Necasetten Taharet', 'Setr-i Avret', 'Vakit'],
    correctIndex: 1,
    explanation: 'Necasetten taharet maddi kirlerden (elbise, beden, mekân temizliği) arınmaktır; abdest almak ise hadesten taharettir.',
  },
  {
    id: 'post-2',
    testType: 'post',
    topicTag: 'Namazın İçindeki Farzlar',
    question: 'Aşağıdaki gruplardan hangisi tamamen namazın İÇİNDEN (rükünlerinden) oluşur?',
    options: [
      'Niyet, Kıyam, Rükû',
      'İftitah Tekbiri, Kıraat, Secde',
      'Vakit, Kıble, Kâde-i Ahîre',
      'Abdest, Kıyam, Selam',
    ],
    correctIndex: 1,
    explanation: 'İftitah Tekbiri, Kıraat ve Secde namazın içindeki 6 farz arasında yer alır.',
  },
  {
    id: 'post-3',
    testType: 'post',
    topicTag: 'Rekâtlar',
    question: 'Bir gün içinde kılınan beş vakit namaz ile Vitir namazının toplam rekât sayısı kaçtır?',
    options: ['32', '37', '40', '44'],
    correctIndex: 2,
    explanation: 'Sabah (4) + Öğle (10) + İkindi (8) + Akşam (5) + Yatsı (10) + Vitir (3) = 40 rekâttır.',
  },
  {
    id: 'post-4',
    testType: 'post',
    topicTag: 'Rekâtlar',
    question: 'Yatsı namazının son sünnetinden sonra kılınan ve hükmü "Vacip" olan 3 rekâtlık namaz hangisidir?',
    options: ['Teravih', 'Vitir', 'Teheccüd', 'Kuşluk'],
    correctIndex: 1,
    explanation: 'Vitir namazı 3 rekât olup hükmü vaciptir; üçüncü rekâtta Kunut duaları okunur.',
  },
  {
    id: 'post-5',
    testType: 'post',
    topicTag: 'Özel Namazlar',
    question: 'Cenaze namazıyla ilgili aşağıdaki bilgilerden hangisi DOĞRUDUR?',
    options: [
      'Cuma günü kılınması şarttır.',
      'Rükû ve secdesi vardır.',
      'Hükmü farz-ı kifayedir ve ayakta dört tekbirle kılınır.',
      'İki rekâtlık vacip bir namazdır.',
    ],
    correctIndex: 2,
    explanation: 'Cenaze namazı Müslümanların bir kısmının kılmasıyla diğerlerinden sorumluluğun düştüğü farz-ı kifayedir; rükû ve secdesi yoktur.',
  },
  {
    id: 'post-6',
    testType: 'post',
    topicTag: 'Abdest & Gusül',
    question: 'Ağza su vermek ve burna su çekmek aşağıdakilerden hangisinin farzları arasındadır?',
    options: ['Abdestin', 'Teyemmümün', 'Guslün', 'Cuma namazının'],
    correctIndex: 2,
    explanation: 'Ağza ve burna su vermek normal abdestte sünnet, gusül (boy abdesti) alırken ise farzdır.',
  },
  {
    id: 'post-7',
    testType: 'post',
    topicTag: 'Namazın Kılınışı',
    question: 'Namazın son oturuşuna (Ettehiyyâtü okuyacak kadar oturmaya) ne ad verilir?',
    options: ['Kıyam', 'Kıraat', 'Kâde-i Ahîre', 'İftitah'],
    correctIndex: 2,
    explanation: 'Son oturuş anlamına gelen Kâde-i Ahîre namazın içindeki son farzdır.',
  },
  {
    id: 'post-8',
    testType: 'post',
    topicTag: 'Özel Namazlar',
    question: 'Hutbe okunarak cemaatle kılınan iki namaz hangi seçenekte birlikte verilmiştir?',
    options: [
      'Sabah ve Akşam',
      'Cuma ve Bayram',
      'Teravih ve Vitir',
      'Öğle ve Cenaze',
    ],
    correctIndex: 1,
    explanation: 'Cuma namazında farzdan önce, Bayram namazlarında ise namazdan sonra hutbe okunur.',
  },
  {
    id: 'post-9',
    testType: 'post',
    topicTag: 'Namazın Önemi',
    question: 'Ankebût suresi 45. ayette namazın insanı hangi şeylerden alıkoyduğu vurgulanır?',
    options: [
      'Çalışmaktan ve okumaktan',
      'Hayâsızlıktan ve kötülükten',
      'Seyahat etmekten',
      'Arkadaş edinmekten',
    ],
    correctIndex: 1,
    explanation: 'Ayet-i kerimede "Muhakkak ki namaz hayâsızlıktan ve kötülükten alıkoyar" buyrulmaktadır.',
  },
  {
    id: 'post-10',
    testType: 'post',
    topicTag: 'Rekâtlar',
    question: 'Hangi iki vakit namazın toplam rekât sayısı aynıdır (10 rekât)?',
    options: [
      'Sabah ve Akşam',
      'Öğle ve İkindi',
      'Öğle ve Yatsı',
      'İkindi ve Akşam',
    ],
    correctIndex: 2,
    explanation: 'Hem Öğle hem de Yatsı namazı 4 ilk sünnet + 4 farz + 2 son sünnet olmak üzere 10’ar rekâttır.',
  },
];

export const DEFAULT_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  // Doğru / Yanlış (6 soru x 5 puan = 30 puan)
  {
    id: 'w-tf-1',
    kind: 'tf',
    prompt: 'Namaz kılmadan önce abdest almaya "Hadesten Taharet" denir.',
    answerKey: 'Doğru',
    points: 5,
  },
  {
    id: 'w-tf-2',
    kind: 'tf',
    prompt: 'Akşam namazında önce 2 rekât sünnet, sonra 3 rekât farz kılınır.',
    answerKey: 'Yanlış',
    points: 5,
    hint: 'Akşam namazı vakti dar olduğu için önce 3 rekât farz kılınır.',
  },
  {
    id: 'w-tf-3',
    kind: 'tf',
    prompt: 'Cenaze namazında rükû ve secde yapılmaz, ayakta kılınır.',
    answerKey: 'Doğru',
    points: 5,
  },
  {
    id: 'w-tf-4',
    kind: 'tf',
    prompt: 'Başı meshetmek abdestin farzlarından biridir.',
    answerKey: 'Doğru',
    points: 5,
  },
  {
    id: 'w-tf-5',
    kind: 'tf',
    prompt: 'Vitir namazının hükmü sünnettir ve 2 rekâttır.',
    answerKey: 'Yanlış',
    points: 5,
    hint: 'Vitir namazı 3 rekâttır ve hükmü vaciptir.',
  },
  {
    id: 'w-tf-6',
    kind: 'tf',
    prompt: 'Teravih namazı sadece Ramazan ayında kılınan bir namazdır.',
    answerKey: 'Doğru',
    points: 5,
  },

  // Boşluk Doldurma (6 soru x 5 puan = 30 puan)
  {
    id: 'w-fill-1',
    kind: 'fill',
    prompt: 'Namaza başlarken "Allahu Ekber" demeye .......... denir.',
    answerKey: 'İftitah Tekbiri',
    acceptedKeywords: ['iftitah tekbiri', 'iftitah', 'başlama tekbiri'],
    points: 5,
  },
  {
    id: 'w-fill-2',
    kind: 'fill',
    prompt: 'Namazda elleri dizlere koyarak eğilmeye .......... denir.',
    answerKey: 'Rükû',
    acceptedKeywords: ['rüku', 'rükû'],
    points: 5,
  },
  {
    id: 'w-fill-3',
    kind: 'fill',
    prompt: 'Su bulunmadığında temiz toprakla yapılan temizliğe .......... denir.',
    answerKey: 'Teyemmüm',
    acceptedKeywords: ['teyemmüm', 'teyemmum'],
    points: 5,
  },
  {
    id: 'w-fill-4',
    kind: 'fill',
    prompt: 'Namazda ayakta durmaya .........., Kur’an okumaya ise kıraat denir.',
    answerKey: 'Kıyam',
    acceptedKeywords: ['kıyam', 'kiyam'],
    points: 5,
  },
  {
    id: 'w-fill-5',
    kind: 'fill',
    prompt: 'Günde beş vakit namazın ve Vitir namazının toplam rekât sayısı .......... rekâttır.',
    answerKey: '40',
    acceptedKeywords: ['40', 'kırk'],
    points: 5,
  },
  {
    id: 'w-fill-6',
    kind: 'fill',
    prompt: 'Cuma namazı erkeklere cemaatle kılınması gereken .......... bir ibadettir.',
    answerKey: 'Farz',
    acceptedKeywords: ['farz', 'farz-ı ayn', 'farzı ayn'],
    points: 5,
  },

  // Klasik Açık Uçlu Yazılı Soruları (4 soru x 10 puan = 40 puan)
  {
    id: 'w-cls-1',
    kind: 'classic',
    prompt: 'Abdestin farzları nelerdir? Sırasıyla yazınız.',
    answerKey:
      '1) Yüzü yıkamak, 2) Elleri dirseklerle beraber yıkamak, 3) Başın dörtte birini meshetmek, 4) Ayakları topuklarla beraber yıkamak.',
    acceptedKeywords: ['yüz', 'dirsek', 'baş', 'meshet', 'ayak', 'topuk'],
    points: 10,
  },
  {
    id: 'w-cls-2',
    kind: 'classic',
    prompt: 'Namazın dışındaki farzlardan (şartlarından) en az dört tanesini yazıp kısaca açıklayınız.',
    answerKey:
      'Hadesten taharet (abdest/gusül almak), Necasetten taharet (elbise ve yer temizliği), Setr-i avret (örtünmek), İstikbal-i kıble (Kâbe’ye yönelmek), Vakit (namaz vaktinin girmesi), Niyet (hangi namazı kılacağını bilmek).',
    acceptedKeywords: ['hadesten', 'necasetten', 'avret', 'kıble', 'vakit', 'niyet'],
    points: 10,
  },
  {
    id: 'w-cls-3',
    kind: 'classic',
    prompt: 'Namaz ibadetinin bir öğrencinin günlük hayatına ve ahlakına ne gibi faydaları vardır? İki madde yazınız.',
    answerKey:
      '1) Vakitleri takip etmeyi ve zamanı planlı kullanmayı öğretir. 2) İnsanı kötülüklerden uzaklaştırır, temizlik alışkanlığı ve iç huzur kazandırır.',
    acceptedKeywords: ['zaman', 'plan', 'temiz', 'huzur', 'kötülük', 'disiplin', 'ahlak'],
    points: 10,
  },
  {
    id: 'w-cls-4',
    kind: 'classic',
    prompt: 'Sabah, Öğle ve Akşam namazlarının farz ve sünnet rekât sayılarını yazınız.',
    answerKey:
      'Sabah: 2 sünnet + 2 farz = 4 rekât. Öğle: 4 ilk sünnet + 4 farz + 2 son sünnet = 10 rekât. Akşam: 3 farz + 2 sünnet = 5 rekât.',
    acceptedKeywords: ['sabah', 'öğle', 'akşam', '2', '4', '3', '10', '5'],
    points: 10,
  },
];

export const FARZ_SORT_ITEMS: {
  id: string;
  label: string;
  category: 'dis' | 'ic';
  hint: string;
}[] = [
  { id: 's1', label: 'Hadesten Taharet', category: 'dis', hint: 'Abdest veya gusül almak' },
  { id: 's2', label: 'İftitah Tekbiri', category: 'ic', hint: '"Allahu Ekber" diyerek başlamak' },
  { id: 's3', label: 'Necasetten Taharet', category: 'dis', hint: 'Beden, kıyafet ve yer temizliği' },
  { id: 's4', label: 'Kıyam', category: 'ic', hint: 'Namazda ayakta durmak' },
  { id: 's5', label: 'Setr-i Avret', category: 'dis', hint: 'Uygun şekilde örtünmek' },
  { id: 's6', label: 'Kıraat', category: 'ic', hint: 'Kur’an’dan sure/ayet okumak' },
  { id: 's7', label: 'İstikbal-i Kıble', category: 'dis', hint: 'Kâbe yönüne dönmek' },
  { id: 's8', label: 'Rükû', category: 'ic', hint: 'Eller dizde eğilmek' },
  { id: 's9', label: 'Vakit', category: 'dis', hint: 'Namaz vaktinin girmesi' },
  { id: 's10', label: 'Secde', category: 'ic', hint: 'Alnı ve burnu yere koymak' },
  { id: 's11', label: 'Niyet', category: 'dis', hint: 'Kalben niyet etmek' },
  { id: 's12', label: 'Kâde-i Ahîre', category: 'ic', hint: 'Namaz sonunda oturmak' },
];

export const REKAT_MATCH_PAIRS: { id: string; prayer: string; answer: string }[] = [
  { id: 'm1', prayer: 'Sabah Namazı', answer: '2 Sünnet + 2 Farz (4)' },
  { id: 'm2', prayer: 'Öğle Namazı', answer: '4 İlk Sünnet + 4 Farz + 2 Son Sünnet (10)' },
  { id: 'm3', prayer: 'İkindi Namazı', answer: '4 Sünnet + 4 Farz (8)' },
  { id: 'm4', prayer: 'Akşam Namazı', answer: '3 Farz + 2 Sünnet (5)' },
  { id: 'm5', prayer: 'Yatsı Namazı', answer: '4 İlk Sünnet + 4 Farz + 2 Son Sünnet (10)' },
  { id: 'm6', prayer: 'Vitir Namazı', answer: '3 Rekât Vacip (3)' },
];
