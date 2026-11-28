export type SymbolChar = "%" | "&" | "*" | "@" | "#" | "~";

export interface SymbolDefinition {
  symbol: SymbolChar;
  letter: string;
  label: string;
  sourceTitle: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  year?: string;
  title: string;
  imagePath: string;
  memoryText: string;
}

export interface SuperheroCardData {
  id: string;
  name: string;
  heroAlias: string;
  tagline: string;
  description: string;
  stats: {
    strength: number;
    patience: number;
    intuition: number;
  };
  videoPath: string;
  posterPath?: string;
}

export interface ReasonCardData {
  id: string;
  title: string;
  text: string;
}

export interface QuizQuestionData {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  wrongReaction: string;
  wrongImagePath?: string;
  correctPraise: string;
}

export interface CrosswordWordInput {
  word: string;
  clue: string;
}

export interface CartoonSceneData {
  id: string;
  timeRange: string;
  title: string;
  caption: string;
  mood: "comfort" | "joy" | "years" | "warmth";
}

export interface AchievementData {
  id: string;
  title: string;
  badge: string;
  story: string;
}

export interface StopFrameRoundData {
  id: string;
  title: string;
  videoPath: string;
  pauseAt: number;
  durationDemo: number;
  question: string;
  options: string[];
  correctIndex: number;
  wrongComment: string;
  successComment: string;
  revealDescription: string;
}

export interface QuestConfig {
  meta: {
    title: string;
    subtitle: string;
    momName: string;
    footerText: string;
  };
  introNote: {
    authorLabel: string;
    replicas: string[];
  };
  passcode: {
    title: string;
    question: string;
    placeholder: string;
    acceptedAnswers: string[];
    hints: string[];
    successMessage: string;
  };
  symbols: Record<SymbolChar, SymbolDefinition>;
  symbolOrder: SymbolChar[];
  module1: {
    title: string;
    subtitle: string;
    symbol: SymbolChar;
    timelineTitle: string;
    timelineIntroNote: string;
    timelineSubtitle: string;
    timeline: TimelineItem[];
    puzzle: {
      title: string;
      description: string;
      gridSize: number;
      imagePath: string;
      solvedCaption: string;
    };
  };
  module2: {
    title: string;
    subtitle: string;
    symbol: SymbolChar;
    galleryTitle: string;
    gallerySubtitle: string;
    heroes: SuperheroCardData[];
    match3: {
      title: string;
      description: string;
      targetScore: number;
    };
  };
  module3: {
    title: string;
    subtitle: string;
    symbol: SymbolChar;
    music: {
      enabled: boolean;
      title: string;
      artist: string;
      audioPath: string;
      coverPath?: string;
    };
    reasonsTitle: string;
    reasonsSubtitle: string;
    reasons: ReasonCardData[];
    quiz: {
      title: string;
      description: string;
      questions: QuizQuestionData[];
      rankByScore: Record<number, { title: string; subtitle: string }>;
    };
  };
  module4: {
    title: string;
    subtitle: string;
    symbol: SymbolChar;
    cartoon: {
      title: string;
      description: string;
      scenes: CartoonSceneData[];
    };
    crossword: {
      title: string;
      description: string;
      words: CrosswordWordInput[];
    };
  };
  module5: {
    title: string;
    subtitle: string;
    symbol: SymbolChar;
    dreamCar: {
      title: string;
      badge: string;
      description: string;
      videoPath: string;
    };
    achievementsTitle: string;
    achievementsSubtitle: string;
    achievements: AchievementData[];
    stopFrame: {
      title: string;
      description: string;
      rounds: StopFrameRoundData[];
    };
  };
  finale: {
    casketTitle: string;
    casketSubtitle: string;
    letterTitle: string;
    letterParagraphs: string[];
    signature: string;
    voiceMessage: {
      enabled: boolean;
      title: string;
      subtitle: string;
      audioPath: string;
    };
    finaleVideo: {
      enabled: boolean;
      title: string;
      videoPath: string;
      posterPath?: string;
    };
  };
}

export const questData: QuestConfig = {
  meta: {
    title: "Твой подарок в виде моей оцифрованной любви ❤️",
    subtitle:
      "Это сайт-квест, который напомнит о тёплых воспоминаниях, заставит посмеяться и докажет, что ты лучшая мама! Сделано Идрисовым Даниэлем для своей мамы Шалаевой (Идрисовой) Радмилы с огрооооооомной любовью.",
    momName: "Мамочка",
    footerText: "С любовью от Даниэля · День матери · 29.11.2026",
  },
  introNote: {
    authorLabel: "От Даниэля · лично для тебя",
    replicas: [
      "Доброе утро, Радмила! Мам, этот небольшой сайт-квест я собрал специально для тебя, чтобы ещё раз напомнить, как сильно я тебя люблю.",
      "Я очень хотел сказать тебе кое-что важное, но немного стеснялся — поэтому мои слова спрятались в этой шкатулке. Чтобы её открыть, нужно собрать код из 6 символов: %, &, *, @, # и ~.",
      "Впереди тебя ждут 5 островов с фотками, видосами и небольшими играми. За каждый пройденный остров ты получишь один символ — а первый добудешь прямо сейчас!",
    ],
  },
  passcode: {
    title: "Проверка на родство",
    question:
      "Перед входом в игру нужно убедиться, что ты точно моя мама... Напомни-ка наше кодовое слово?",
    placeholder: "Введи секретное слово...",
    acceptedAnswers: ["брокколи", "броколи"],
    hints: [
      "Тайное название для нашей семьи (Я, Ты, Женя)",
      "Овощ такой",
      "Зелёный, и многие его не любят. Беее",
    ],
    successMessage:
      "Точно! Свои узнаны на 100%. Первый тайный символ % уже твой!",
  },
  symbols: {
    "%": {
      symbol: "%",
      letter: "Л",
      label: "Свои люди",
      sourceTitle: "Кодовое слово",
      description: "Символ нашего семейного пароля, который знаем только мы.",
    },
    "&": {
      symbol: "&",
      letter: "Ю",
      label: "Память",
      sourceTitle: "Архив памяти",
      description: "Наши старые фотки и моменты, которые греют до сих пор.",
    },
    "*": {
      symbol: "*",
      letter: "Б",
      label: "Суперсила",
      sourceTitle: "Штаб супергероя",
      description: "Потому что ты справляешься с чем угодно круче любого киногероя.",
    },
    "@": {
      symbol: "@",
      letter: "О",
      label: "Телепатия",
      sourceTitle: "Комната телепатии",
      description: "За то, как хорошо ты меня знаешь и чувствуешь.",
    },
    "#": {
      symbol: "#",
      letter: "В",
      label: "Кино и смыслы",
      sourceTitle: "Кинотеатр",
      description: "История о тепле, которое всегда возвращается обратно.",
    },
    "~": {
      symbol: "~",
      letter: "Ь",
      label: "Мечта и детство",
      sourceTitle: "Зал достижений",
      description: "Мои детские видео, тёплый смех и обещание про красный джип.",
    },
  },
  symbolOrder: ["%", "&", "*", "@", "#", "~"],
  module1: {
    title: "Архив памяти",
    subtitle: "Старые фотки и честные истории к ним",
    symbol: "&",
    timelineTitle: "Линия нашего пути",
    timelineIntroNote:
      "Я изначально хотел собрать карту значимых моментов — моё рождение, нашу поездку в Сочи, твою свадьбу и всё такое, но в моменте понял, что все эти фотки тяжело будет найти, поэтому решил использовать те, которые нашёл. Но и тут незадача: когда я их скачал, понял, что забыл записывать даты, поэтому тут просто фотки, которые я посчитал интересными, и факты о них. Расставлены вроде в хронологической последовательности!",
    timelineSubtitle:
      "Нажимай на любую карточку, чтобы перевернуть её и прочитать историю с обратной стороны.",
    timeline: [
      {
        id: "t1",
        title: "Даня и Роза",
        imagePath: "/media/timeline/photo-1.jpg",
        memoryText:
          "Очень-очень старая фотка. Самая ранняя из этих. Стал моделью на фотосессии в 2 (или 3) года, когда кто-то не становится даже во взрослом возрасте. Спасибо, мам!",
      },
      {
        id: "t2",
        title: "Пока, садик!",
        imagePath: "/media/timeline/photo-2.jpg",
        memoryText:
          "Наверное, единственный выпускной, который я вообще не помню. Ну оно и ясно — я же только формироваться как личность начал.",
      },
      {
        id: "t3",
        title: "Море и Турция!",
        imagePath: "/media/timeline/photo-3.jpg",
        memoryText:
          "(Ещё фотка с проф. фотосессии, вот это я крутой, блин.) Помню, что жёстко устал, но старался держаться, чтобы тебя не подводить.",
      },
      {
        id: "t4",
        title: "Арт-квадрат",
        imagePath: "/media/timeline/photo-4.jpg",
        memoryText:
          "С этой фоткой вообще смешное воспоминание. Я, по-моему, в этот день был впервые в Арт-квадрате и впервые при тебе случайно проматерился, но, насколько я помню, ты меня особо тогда не ругала.",
      },
      {
        id: "t5",
        title: "10 лет",
        imagePath: "/media/timeline/photo-5.jpg",
        memoryText:
          "А этот день рождения мне запомнился, потому что он один из немногих (в том возрасте), который проходил в городе. Я сразу как проснулся, получил пакет с огромным количеством разных мелких игрушек. Мне почему-то так понравилось, что игрушки хоть и небольшие, зато их много и они разные — прямо вообще с самого утра было отличное настроение.",
      },
      {
        id: "t6",
        title: "Ещё одна фотосессия, офигеть можно | Свадьба",
        imagePath: "/media/timeline/photo-6.jpg",
        memoryText:
          "Ну тут всё по-простому — твоя свадьба. Было весело и прикольно!",
      },
    ],
    puzzle: {
      title: "Собери фото-пазл (5×5)",
      description:
        "Нажимай на два кусочка, чтобы поменять их местами. Когда наша фотка на пирсе сложится целиком, получишь символ &.",
      gridSize: 5,
      imagePath: "/media/puzzle/puzzle.jpg",
      solvedCaption: "Идеально!",
    },
  },
  module2: {
    title: "Штаб супергероя",
    subtitle: "Кого ты на самом деле напоминаешь в обычной жизни",
    symbol: "*",
    galleryTitle: "Мама-супергерой",
    gallerySubtitle:
      "Небольшое досье в видеоформате — нажми на звук в углу, если захочется включить аудио.",
    heroes: [
      {
        id: "superman",
        name: "СуперМама",
        heroAlias: "Супермен",
        tagline: "Такая же сильная и быстрая, как Супермен",
        description:
          "В детстве всегда восхищался, как ты сама со всем справляешься.",
        stats: {
          strength: 99,
          patience: 96,
          intuition: 95,
        },
        videoPath: "/media/superheroes/superman.mp4",
      },
      {
        id: "ironman",
        name: "Неограниченные ресурсы",
        heroAlias: "Железный человек",
        tagline:
          "В моих глазах богаче Тони Старка — всегда есть деньги мне на шаурму",
        description:
          "Спасибо большое за всё, что делаешь (делаете с Женей) для моего благосостояния.",
        stats: {
          strength: 94,
          patience: 95,
          intuition: 97,
        },
        videoPath: "/media/superheroes/ironman.mp4",
      },
      {
        id: "strange",
        name: "Мастер предвидения",
        heroAlias: "Доктор Стрэндж",
        tagline: "Всегда знаешь будущее",
        description: "И поэтому всегда даёшь лучшие советы.",
        stats: {
          strength: 93,
          patience: 99,
          intuition: 100,
        },
        videoPath: "/media/superheroes/strange.mp4",
      },
    ],
    match3: {
      title: "Три в ряд: минутка расслабона",
      description:
        "Я знаю, как сильно ты любишь такие игры, так что вот минутка расслабона! Собирай 3 или больше одинаковых кристалла в ряд (свайпом или двумя касаниями), набери 150 очков и забирай символ *.",
      targetScore: 150,
    },
  },
  module3: {
    title: "Комната телепатии",
    subtitle: "За что я тебя ценю и насколько хорошо ты меня знаешь",
    symbol: "@",
    music: {
      enabled: false,
      title: "",
      artist: "",
      audioPath: "",
    },
    reasonsTitle: "Почему ты — лучшая мама",
    reasonsSubtitle:
      "Без пафоса и шаблонов — просто несколько вещей, за которые я тебе очень благодарен.",
    reasons: [
      {
        id: "r1",
        title: "Самые вкусные завтраки и забота за столом",
        text: "Даже когда я говорю, что не хочу есть, ты всё равно сделаешь так, что через пять минут я уже сижу и уплетаю за обе щёки. С тобой вообще невозможно остаться голодным.",
      },
      {
        id: "r2",
        title: "Самые тёплые поздравления и подписи",
        text: "Ты всегда умеешь написать или сказать так искренне, что потом перечитываешь и реально трогает. Даже твои подписи на старых детских видео — это просто в самое сердце.",
      },
      {
        id: "r3",
        title: "Ты самая красивая и яркая",
        text: "На любой фотке — на отдыхе, на свадьбе, просто в обычный день — у тебя такая энергия, что рядом сразу хочется улыбаться.",
      },
      {
        id: "r4",
        title: "Ты всегда на моей стороне",
        text: "Когда что-то не получается или я устаю, ты не пилишь, а спокойно поддерживаешь и помогаешь разложить всё по полкам. С тобой чувствуется опора.",
      },
      {
        id: "r5",
        title: "С тобой легко и смешно",
        text: "Я ценю, что у нас свои приколы, своё кодовое слово «брокколи», и можно просто поболтать или посмеяться без всякой натянутости.",
      },
      {
        id: "r6",
        title: "За всё, что вы с Женей для меня делаете",
        text: "Не всегда говорю это вслух каждый день, но я правда вижу и очень ценю, сколько сил и внимания ты вкладываешь в моё будущее и комфорт.",
      },
    ],
    quiz: {
      title: "Квиз: насколько хорошо ты знаешь сына?",
      description:
        "5 вопросов про меня. Отвечай как чувствуешь — в конце узнаем твой точный счёт!",
      questions: [
        {
          id: "q1",
          question: "Моё любимое блюдо, которое ты готовишь?",
          options: [
            "Домашние пельмени",
            "Салат",
            "Запечённая курица с картошкой",
          ],
          correctIndex: 1,
          wrongReaction:
            "Вкусно, конечно, но нет! Подумай про что-то более лёгкое и свежее, что я вечно готов есть 😄",
          correctPraise: "Точно! Салат — это прямо классика в моём топе!",
        },
        {
          id: "q2",
          question:
            "Во сколько я обычно ложусь спать на выходных, когда засиживаюсь за делами?",
          options: ["В 10 вечера", "В 2 часа ночи", "В 12 ночи"],
          correctIndex: 1,
          wrongReaction:
            "Ха-ха, если бы! В это время у меня обычно только самый разгар дел за ноутбуком.",
          correctPraise:
            "В яблочко! В 2 ночи — это моя база на выходных (вот и этот сайт ночью доделываю).",
        },
        {
          id: "q3",
          question: "Кем я мечтал стать, когда был совсем маленьким?",
          options: ["Космонавтом", "Пожарным", "Доктором"],
          correctIndex: 0,
          wrongReaction:
            "Мимо! Вспомни куда повыше — к ракетам и звёздам 🚀",
          correctPraise: "Да! Космонавтом!",
        },
        {
          id: "q4",
          question: "В какую страну или город я больше всего хочу съездить?",
          options: ["США", "Китай", "Германия"],
          correctIndex: 1,
          wrongReaction:
            "Нет, не туда! Выбери страну в Азии с огромными мегаполисами и технологиями.",
          correctPraise: "Точно, Китай! Очень хочется туда выбраться.",
        },
        {
          id: "q5",
          question: "Моя любимая книга?",
          options: [
            "«Мартин Иден»",
            "«Мцыри»",
            "«Преступление и Наказание»",
          ],
          correctIndex: 1,
          wrongReaction:
            "Сильные книги, но любимая другая — поэма Лермонтова!",
          correctPraise: "Верно! «Мцыри» — прямо в точку!",
        },
      ],
      rankByScore: {
        5: {
          title: "5 из 5 — Идеальное попадание!",
          subtitle:
            "Мам, ты реально знаешь меня на все сто! Символ @ твой без единого сомнения.",
        },
        4: {
          title: "4 из 5 — Почти угадала!",
          subtitle:
            "Совсем чуть-чуть до идеала не хватило, но связь у нас мощнейшая! Забирай символ @.",
        },
        3: {
          title: "3 из 5 — Почти угадала!",
          subtitle:
            "Хороший результат, половину с лишним поймала сразу! Символ @ переходит к тебе.",
        },
        2: {
          title: "2 из 5 — Нужно больше общаться 😄",
          subtitle:
            "Повод почаще созваниваться и болтать ни о чём! А символ @ всё равно твой.",
        },
        1: {
          title: "1 из 5 — Я точно твой сын? 😄",
          subtitle:
            "Шучу конечно! Зато теперь ты точно всё про меня освежила в памяти. Держи символ @!",
        },
        0: {
          title: "0 из 5 — Я точно твой сын? 😄",
          subtitle:
            "Видимо, давно не сидели и не болтали за чаем! Срочно исправляем, а символ @ забирай.",
        },
      },
    },
  },
  module4: {
    title: "Кинотеатр",
    subtitle: "Короткая история и наш семейный кроссворд",
    symbol: "#",
    cartoon: {
      title: "Мини-фильм «Круговорот заботы в семье»",
      description:
        "Короткая 30-секундная история без лишних слов — нажми Play и посмотри по очереди все 4 сцены.",
      scenes: [
        {
          id: "s1",
          timeRange: "00:00 – 00:08",
          title: "Сцена 1 · Утешение",
          caption:
            "Уютный вечерний свет. Маленький мальчик сидит на полу рядом со сломанной деревянной машинкой и плачет. Подходит мама, присаживается рядом и протягивает к нему тёплые ладони.",
          mood: "comfort",
        },
        {
          id: "s2",
          timeRange: "00:08 – 00:15",
          title: "Сцена 2 · Исцеление и радость",
          caption:
            "Мальчик касается светящихся рук мамы — тёплый золотой свет переходит на него. Слёзы высыхают, появляется широкая улыбка, и он бежит дальше играть, а мама тепло улыбается вслед.",
          mood: "joy",
        },
        {
          id: "s3",
          timeRange: "00:15 – 00:22",
          title: "Сцена 3 · Спустя 25 лет",
          caption:
            "Спокойный осенний день. Проходят годы. Мама неспешно идёт домой с двумя тяжёлыми бумажными пакетами и на секунду останавливается перевести дух.",
          mood: "years",
        },
        {
          id: "s4",
          timeRange: "00:22 – 00:30",
          title: "Сцена 4 · Возвращение тепла",
          caption:
            "Рядом появляется взрослый сын, улыбается и подставляет руки под пакеты, забирая их у мамы. Ладони вспыхивают тем же золотым светом — и они вместе идут домой.",
          mood: "warmth",
        },
      ],
    },
    crossword: {
      title: "Кроссворд «Про нас»",
      description:
        "Нажимай на клетку, читай вопрос сверху и вписывай буквы. Если захочется подсказку — жми на лампочку.",
      words: [
        {
          word: "БРОККОЛИ",
          clue: "Тайный код нашей семьи",
        },
        {
          word: "ХАНЖАРОВО",
          clue: "Моё любимое место",
        },
        {
          word: "АДИДАС",
          clue: "Какой фирмы были наши парные футболки красного цвета",
        },
        {
          word: "КАЧАЛКА",
          clue: "Как я называю Менделеев Фитнес",
        },
        {
          word: "СЕМЬЯ",
          clue: "Самое ценное для меня",
        },
        {
          word: "ЛЕЛЬ",
          clue: "Где проходила свадьба?",
        },
      ],
    },
  },
  module5: {
    title: "Зал достижений",
    subtitle: "Обещание на будущее и детские видео со стоп-кадром",
    symbol: "~",
    dreamCar: {
      title: "Когда-нибудь я подарю тебе красный джип, мам",
      badge: "Обещание от сына",
      description:
        "Пусть это видео пока стоит здесь как напоминание. Когда-нибудь я обязательно подарю тебе красный джип — и ты будешь ездить на нём самой счастливой ❤️",
      videoPath: "/media/achievements/jeep.mp4",
    },
    achievementsTitle: "Твои жизненные ачивки",
    achievementsSubtitle:
      "Нажми на любой трофей, чтобы открыть историю его получения.",
    achievements: [
      {
        id: "a1",
        title: "Мастер фразы «Я же говорила»",
        badge: "Точность 99.9%",
        story:
          "Выдаётся за феноменальную способность предсказывать погоду, людей и исход любой затеи раньше всех остальных.",
      },
      {
        id: "a2",
        title: "Шеф-повар, с которым не поспоришь",
        badge: "Самые вкусные салаты",
        story:
          "Награда за умение накормить так вкусно и уютно, что после поездки домой приходится перестраивать весь рацион.",
      },
      {
        id: "a3",
        title: "Личный фотограф и хроникёр детства",
        badge: "Золотой архив",
        story:
          "За те самые видео из 2011 года, за которые ты, по твоим же словам, готова отдать всё — и которые теперь бесценны для меня.",
      },
      {
        id: "a4",
        title: "Главная поддержка в любой момент",
        badge: "24/7 на связи",
        story:
          "За спокойствие, веру в меня и советы, после которых любые сложные задачи решаются проще.",
      },
    ],
    stopFrame: {
      title: "Угадай, что я сказал дальше!",
      description:
        "Смотри мои детские видео — за секунду до главного слова ролик замрёт на стоп-кадре. Угадай, что было дальше, чтобы досмотреть момент до конца!",
      rounds: [
        {
          id: "sf1",
          title: "Раунд 1 · Книжка с фигурами на траве",
          videoPath: "/media/childhood_videos/video-1.mp4",
          pauseAt: 13.7,
          durationDemo: 56,
          question:
            "Стоп-кадр! Ты спрашиваешь, на что похож красный пятиугольник. Что я сейчас отвечу?",
          options: ["Домика", "Кубика", "Дюмай Дюмай"],
          correctIndex: 0,
          wrongComment:
            "Не-а! Попробуй вспомнить, как смешно я в детстве произносил слово «дом» 😄",
          successComment: "Да! «А домика!» — смотри дальше!",
          revealDescription:
            "«А домика!» — а потом ещё и «думы-думы-думы» с карандашом.",
        },
        {
          id: "sf2",
          title: "Раунд 2 · Поделка за столом",
          videoPath: "/media/childhood_videos/video-2.mp4",
          pauseAt: 3.3,
          durationDemo: 16,
          question:
            "Стоп-кадр! Я держу в руках свою зелёную поделку. Что это, по-моему?",
          options: [
            "Подделка",
            "Собачка непонятная",
            "Монстрик",
            "Таракан",
          ],
          correctIndex: 1,
          wrongComment:
            "Не угадала! Посмотри внимательнее на эту конструкцию — я в ней разглядел вполне конкретного зверя 😄",
          successComment: "Точно! «Собачка непонятная» — смотрим дальше!",
          revealDescription:
            "«Я сделал собачку непонятную» — будущий Илон Маск в деле 🚀",
        },
        {
          id: "sf3",
          title: "Раунд 3 · Эксперимент на кухне",
          videoPath: "/media/childhood_videos/video-3.mp4",
          pauseAt: 8.8,
          durationDemo: 15,
          question:
            "Стоп-кадр! Что я так серьёзно объясняю, как вырастить дома с помощью сахара?",
          options: ["Цветок", "Огурец", "Кристалл"],
          correctIndex: 2,
          wrongComment:
            "Ну какой огурец из сахара 😅 Выбирай вариант из школьной химии!",
          successComment:
            "В точку! Самостоятельный кристалл — досматриваем!",
          revealDescription:
            "«Чтобы сделать самостоятельный кристалл, нужен сахар...» — серьёзнейший учёный на кухне!",
        },
      ],
    },
  },
  finale: {
    casketTitle: "Шкатулка готова открыться",
    casketSubtitle:
      "Вставь все 6 собранных символов в слоты — и увидишь главное слово, ради которого всё задумывалось.",
    letterTitle: "Мамочка, с Днём матери тебя!",
    letterParagraphs: [
      "Вот и сложилось главное слово — ЛЮБОВЬ. Мне правда хотелось сделать тебе не просто дежурную открытку, а место, где собраны наши фотки, детские видео, общие шутки и то, как я на тебя смотрю.",
      "Спасибо тебе за всё, что ты для меня делаешь — за твоё терпение, за советы, за то, что всегда веришь в меня, за твою заботу и за то, что с тобой можно просто быть собой и смеяться. И спасибо вам с Женей за поддержку и всё, что вы делаете для меня каждый день.",
      "Пусть у тебя всегда будет повод улыбаться, меньше поводов для переживаний и больше времени для себя, отдыха и радости. Я тебя очень сильно люблю, мам — и про красный джип я запомнил, всё ещё впереди!",
    ],
    signature: "С огромной любовью, твой сын Даниэль ❤️",
    voiceMessage: {
      enabled: false,
      title: "",
      subtitle: "",
      audioPath: "",
    },
    finaleVideo: {
      enabled: false,
      title: "",
      videoPath: "",
    },
  },
};
