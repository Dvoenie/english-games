/* 25 Days of Christmas English Magic — content.
   Day key = date in December. Step types:
   learn, quiz, match, scramble, gap, order, listen, open, board, gift, final */

window.ADVENT = {
  year: 2026,
  firstDay: 7,
  lastDay: 31,
  giftDay: 25,
  // Facade layout: attic (2), three floors of 6, ground floor 2 + door + 2
  attic: [24, 25],
  floors: [
    [12, 7, 19, 28, 9, 22],
    [16, 26, 10, 14, 30, 8],
    [21, 13, 27, 11, 18, 23]
  ],
  ground: [20, 15, 31, 29, 17], // 31 = the front door
  door: 31
};

window.DAYS = {

/* ───────────── 7 ───────────── */
7: {
  title: "Home Alone: The Big Rush",
  emoji: "⏰",
  tag: "Movie Club · Episode 1",
  minutes: 24,
  intro: "Открываем киноклуб! Всю неделю мы будем «пересматривать» фильм «Один дома» — пересказываем сюжет своими словами и забираем оттуда живую лексику. Сегодня семья собирается в Париж… и кое-что идёт не так.",
  steps: [
    { type: "learn", title: "Новые слова", intro: "Нажмите на карточку, чтобы перевернуть. 🔊 — послушать произношение.",
      cards: [
        { en: "to oversleep", ru: "проспать", ex: "The whole family overslept on the day of the trip.", e: "😴" },
        { en: "a power cut", ru: "отключение электричества", ex: "A storm caused a power cut, so the alarm clocks didn't ring.", e: "🔌" },
        { en: "to be in a rush", ru: "очень торопиться", ex: "Everybody was in a rush to get to the airport.", e: "🏃" },
        { en: "to pack", ru: "собирать вещи", ex: "Have you packed your suitcase yet?", e: "🧳" },
        { en: "to leave somebody behind", ru: "забыть, оставить кого-то", ex: "They left their youngest son behind!", e: "😱" },
        { en: "to count heads", ru: "пересчитать людей", ex: "Dad counted heads, but he made a mistake.", e: "🔢" },
        { en: "to catch / to miss a flight", ru: "успеть / опоздать на рейс", ex: "We nearly missed our flight.", e: "✈️" },
        { en: "the attic", ru: "чердак", ex: "Kevin had to sleep in the attic.", e: "🏚️" }
      ] },
    { type: "watch", title: "🎬 Watch the scene", time: "", link: "",
      scene: "Начало фильма: вечер перед поездкой в большом шумном доме, ссора за ужином, Кевина отправляют на чердак, ночная буря… и утренняя суматоха, когда семья уезжает в аэропорт без него. Примерно первые 15–20 минут фильма.",
      questions: ["How many people are staying in the house?", "Why is Kevin angry with his family?", "Why don't the alarm clocks ring?", "What does the family do in the morning?"] },
    { type: "quiz", title: "Story time",
      intro: "Прочитайте пересказ первой части фильма и ответьте на вопросы.",
      text: "It's the night before a big family trip to Paris. Fifteen relatives are staying in one house, and eight-year-old Kevin feels that nobody listens to him. After an argument at dinner, his mum sends him to sleep in the attic. That night a storm causes a power cut, and the alarm clocks don't ring. In the morning the whole family oversleeps! Everyone is in a terrible rush: they pack, run outside and jump into the vans. A boy from the neighbourhood is standing next to the vans, and when someone counts heads, they count him by mistake. The family catches the flight… without Kevin. He is still asleep in the attic.",
      items: [
        { q: "Where is the family going?", o: ["To Paris", "To London", "To New York"], a: 0 },
        { q: "Why didn't the alarm clocks ring?", o: ["There was a power cut", "Kevin switched them off", "Nobody set them"], a: 0 },
        { q: "Where was Kevin sleeping?", o: ["In the garage", "In the attic", "In the kitchen"], a: 1 },
        { q: "Why was the head count wrong?", o: ["Kevin was hiding", "They counted a neighbour's boy", "Dad can't count"], a: 1 },
        { q: "\"To be in a rush\" means…", o: ["to be in a hurry", "to be tired", "to be angry"], a: 0 }
      ] },
    { type: "match", title: "Find the pairs", intro: "Соедините слово и перевод: нажмите слева, потом справа.",
      pairs: [
        ["to oversleep", "проспать"], ["the attic", "чердак"], ["a power cut", "отключение света"],
        ["to pack", "собирать вещи"], ["relatives", "родственники"], ["a flight", "рейс, перелёт"]
      ] },
    { type: "gap", title: "Fill the gaps", intro: "Впишите одно слово. Подсказки: overslept · rush · pack · missed · behind",
      items: [
        { s: "I didn't hear my alarm clock and I ___ .", a: ["overslept"] },
        { s: "Hurry up! We're in a ___ !", a: ["rush"] },
        { s: "Don't forget to ___ your suitcase tonight.", a: ["pack"] },
        { s: "We were late for the airport and ___ our flight.", a: ["missed"] },
        { s: "Oh no! We left Kevin ___ !", a: ["behind"] }
      ] },
    { type: "open", bonus: true, title: "Your story",
      prompt: "Have you ever overslept or been late for something important? Write 3–4 sentences (или расскажите вслух).",
      phrases: ["Once I overslept and…", "I was in a rush because…", "In the end, …", "Luckily, … / Unfortunately, …"] }
  ]
},

/* ───────────── 8 ───────────── */
8: {
  title: "Christmas Words",
  emoji: "🎄",
  tag: "Vocabulary",
  minutes: 10,
  intro: "Главные рождественские слова. Без них ни одна открытка, песня или фильм не обходится!",
  steps: [
    { type: "learn", title: "Christmas vocabulary", intro: "Переворачивайте карточки и повторяйте вслух.",
      cards: [
        { en: "a wreath", ru: "рождественский венок", ex: "There is a wreath on the front door.", e: "💚" },
        { en: "an ornament / a bauble", ru: "ёлочная игрушка / шар", ex: "We hung red baubles on the tree.", e: "🔴" },
        { en: "a stocking", ru: "рождественский носок (для подарков)", ex: "Santa fills the stockings with sweets.", e: "🧦" },
        { en: "a chimney", ru: "дымоход, труба", ex: "Santa comes down the chimney.", e: "🏠" },
        { en: "a sleigh", ru: "сани", ex: "The sleigh flies across the sky.", e: "🛷" },
        { en: "reindeer", ru: "северный олень (мн. ч. тоже reindeer)", ex: "Nine reindeer pull Santa's sleigh.", e: "🦌" },
        { en: "mistletoe", ru: "омела", ex: "People kiss under the mistletoe.", e: "🌿" },
        { en: "a candy cane", ru: "леденцовая тросточка", ex: "Can I have a candy cane?", e: "🍬" },
        { en: "gingerbread", ru: "имбирное печенье / пряник", ex: "We made a gingerbread house.", e: "🍪" },
        { en: "tinsel", ru: "мишура", ex: "The cat is playing with the tinsel again!", e: "✨" }
      ] },
    { type: "match", title: "Emoji match", intro: "Соедините эмодзи и слово.",
      pairs: [["🛷", "sleigh"], ["🦌", "reindeer"], ["🧦", "stocking"], ["❄️", "snowflake"], ["🍪", "gingerbread"], ["🔔", "bell"], ["⛄", "snowman"]] },
    { type: "scramble", title: "Letters in a muddle", intro: "Соберите слово из букв. Нажимайте буквы по порядку.",
      items: [
        { w: "wreath", h: "Венок на двери" }, { w: "sleigh", h: "На чём летает Санта" },
        { w: "chimney", h: "Сюда спускается Санта" }, { w: "tinsel", h: "Блестящая мишура" },
        { w: "stocking", h: "Носок для подарков" }
      ] },
    { type: "quiz", title: "Quick check",
      items: [
        { q: "Which word is NOT food?", o: ["gingerbread", "tinsel", "pudding"], a: 1 },
        { q: "Santa comes down the …", o: ["chimney", "attic", "garage"], a: 0 },
        { q: "Children hang … by the fireplace.", o: ["sleighs", "wreaths", "stockings"], a: 2 },
        { q: "One reindeer, two …", o: ["reindeers", "reindeer", "reindeeres"], a: 1, why: "Reindeer — как sheep и fish: форма не меняется." },
        { q: "People kiss under the …", o: ["mistletoe", "candy cane", "tinsel"], a: 0 }
      ] },
    { type: "open", bonus: true, title: "My tree",
      prompt: "Describe your Christmas or New Year tree. Use at least 5 words from today.",
      phrases: ["Our tree is…", "There are lots of…", "On the top there is…", "My favourite ornament is…"] }
  ]
},

/* ───────────── 9 ───────────── */
9: {
  title: "Christmas Idioms · Part 1",
  emoji: "✨",
  tag: "Idioms",
  minutes: 12,
  intro: "Идиомы — это выражения, которые нельзя переводить слово в слово. Сегодня шесть самых «праздничных».",
  steps: [
    { type: "learn", title: "Happy idioms",
      cards: [
        { en: "to be in seventh heaven", ru: "быть на седьмом небе от счастья", ex: "When she got a puppy for Christmas, she was in seventh heaven.", e: "☁️" },
        { en: "to make someone's day", ru: "очень порадовать кого-то", ex: "Your card really made my day!", e: "😊" },
        { en: "a blessing in disguise", ru: "не было бы счастья, да несчастье помогло", ex: "Missing the bus was a blessing in disguise: I met an old friend.", e: "🎁" },
        { en: "the more, the merrier", ru: "чем больше, тем веселее", ex: "Bring your friends — the more, the merrier!", e: "👨‍👩‍👧‍👦" },
        { en: "to spread joy", ru: "дарить радость", ex: "Christmas is a time to spread joy.", e: "💝" },
        { en: "to be full of beans", ru: "быть полным энергии", ex: "The kids woke up at 6 a.m. full of beans.", e: "⚡" }
      ] },
    { type: "match", title: "Idiom ↔ meaning", intro: "Найдите значение каждой идиомы (на английском!).",
      pairs: [
        ["in seventh heaven", "extremely happy"], ["make someone's day", "make someone very happy"],
        ["a blessing in disguise", "something bad that brings something good"],
        ["the more, the merrier", "more people = more fun"], ["full of beans", "very energetic"],
        ["spread joy", "make other people happy"]
      ] },
    { type: "quiz", title: "Which idiom fits?",
      items: [
        { q: "— Can my cousins come to the party too?\n— Of course! …", o: ["The more, the merrier!", "Full of beans!", "Seventh heaven!"], a: 0 },
        { q: "Losing that job was … — now I have a job I love.", o: ["the more, the merrier", "a blessing in disguise", "full of beans"], a: 1 },
        { q: "Thank you for the flowers! You've really … !", o: ["made my day", "spread my joy", "been in heaven"], a: 0 },
        { q: "My grandma is 80, but she is still … .", o: ["a blessing in disguise", "full of beans", "the more, the merrier"], a: 1 },
        { q: "Volunteers visit hospitals at Christmas to … .", o: ["make the more", "spread joy", "be in heaven"], a: 1 }
      ] },
    { type: "order", title: "Build the sentence", intro: "Нажимайте слова по порядку.",
      items: [
        { t: "Your card really made my day", ru: "Твоя открытка меня очень порадовала." },
        { t: "Missing the train was a blessing in disguise", ru: "Опоздать на поезд оказалось к лучшему." },
        { t: "She was in seventh heaven", ru: "Она была на седьмом небе." }
      ] },
    { type: "open", bonus: true, title: "Your turn",
      prompt: "Who or what made your day this week? Write 2–3 sentences using one of today's idioms.",
      phrases: ["… really made my day when…", "I was in seventh heaven because…", "It was a blessing in disguise:"] }
  ]
},

/* ───────────── 10 ───────────── */
10: {
  title: "Home Alone: Be Careful What You Wish For",
  emoji: "🌠",
  tag: "Movie Club · Episode 2 · Grammar",
  minutes: 26,
  intro: "Кевин злится на семью и загадывает желание… которое сбывается. Учимся говорить о мечтах и сожалениях с помощью I wish.",
  steps: [
    { type: "learn", title: "Grammar: I wish…", intro: "Три главные схемы. Переверните карточки.",
      cards: [
        { en: "I wish + Past Simple", ru: "мечта о настоящем: «жаль, что сейчас не так»", ex: "I wish I had my own room. (But I don't.)", e: "💭" },
        { en: "I wish + were", ru: "с be часто берут were для всех лиц", ex: "I wish my brother were nicer to me.", e: "🙄" },
        { en: "I wish + could", ru: "жаль, что я не умею / не могу", ex: "I wish I could fly to Paris.", e: "✈️" },
        { en: "I wish + would", ru: "недовольство: «ну почему ты не…»", ex: "I wish you would listen to me!", e: "😤" },
        { en: "I wish + Past Perfect ⭐", ru: "сожаление о прошлом", ex: "I wish I hadn't said that.", e: "😔" }
      ] },
    { type: "watch", title: "🎬 Watch the scene", time: "", link: "",
      scene: "Кевин просыпается в пустом доме. Он ищет родных, а потом решает, что его желание сбылось, и начинает делать всё, что раньше было нельзя.",
      questions: ["Where does Kevin look for his family?", "What does Kevin believe happened?", "Name 3 things he does that his parents don't allow.", "How do his feelings change?"] },
    { type: "quiz", title: "Story time",
      text: "Kevin is angry with his family. Everybody laughs at him, and his older brother eats all the cheese pizza. Kevin goes up to the attic and makes a wish: he wishes his family would disappear. In the morning the house is quiet. Nobody is there! At first Kevin believes that his wish has come true, and he is excited: now he can eat junk food, watch films and jump on his parents' bed. But soon the house starts to feel too big and too quiet…",
      items: [
        { q: "What did Kevin wish?", o: ["For a new sledge", "That his family would disappear", "To go to Paris"], a: 1 },
        { q: "How does Kevin feel at first?", o: ["Excited", "Scared", "Bored"], a: 0 },
        { q: "I wish I … a dog.", o: ["have", "had", "will have"], a: 1 },
        { q: "I wish my sister … so loud.", o: ["isn't", "weren't", "won't be"], a: 1 },
        { q: "I wish you … to me! (жалоба)", o: ["would listen", "will listen", "are listening"], a: 0 },
        { q: "⭐ I wish I … that to Mum yesterday.", o: ["didn't say", "hadn't said", "don't say"], a: 1, why: "Сожаление о прошлом → Past Perfect." }
      ] },
    { type: "gap", title: "Kevin's diary", intro: "Поставьте глагол в правильную форму.",
      items: [
        { s: "I'm alone. I wish Mum ___ (be) here.", a: ["were", "was"] },
        { s: "I can't cook. I wish I ___ (can) cook.", a: ["could"] },
        { s: "The basement is scary. I wish I ___ (be) braver.", a: ["were", "was"] },
        { s: "I don't have any friends here. I wish I ___ (have) a friend.", a: ["had"] },
        { s: "⭐ I was rude to my family. I wish I ___ (not / be) so rude.", a: ["hadn't been", "had not been"] }
      ] },
    { type: "open", title: "Three Christmas wishes",
      prompt: "Write three wishes: one with had, one with could and one with were.",
      phrases: ["I wish I had…", "I wish I could…", "I wish it were…", "⭐ I wish I hadn't…"] }
  ]
},

/* ───────────── 11 ───────────── */
11: {
  title: "Emoji Rebus",
  emoji: "🧩",
  tag: "Puzzles",
  minutes: 10,
  intro: "Сегодня — ребусы из эмодзи и рождественские шутки. Тренируем догадку и слова-«конструкторы».",
  steps: [
    { type: "quiz", title: "Decode the emoji",
      items: [
        { q: "🎅 + 🛷 + 🦌🦌🦌", o: ["Santa rides a sleigh with reindeer.", "Santa eats with reindeer.", "Reindeer buy a sleigh."], a: 0 },
        { q: "⛄ + ☀️ ➡️ 💧", o: ["The snowman went to the beach.", "The snowman melted in the sun.", "The sun made a snowman."], a: 1 },
        { q: "🎁 ➡️ 👧 😍", o: ["The girl lost her present.", "The girl loved her present.", "The girl bought a present."], a: 1 },
        { q: "🎄 + 💡 + ⭐", o: ["We decorated the tree with lights and a star.", "The tree fell on the lamp.", "We bought a star."], a: 0 },
        { q: "🏠 + 👦 + 1️⃣", o: ["My Big House", "Home Alone", "One Boy Show"], a: 1 },
        { q: "🍪 + 🥛 ➡️ 🎅", o: ["Santa bakes cookies.", "Cookies and milk for Santa.", "Santa doesn't like milk."], a: 1 }
      ] },
    { type: "gap", title: "Word maths", intro: "Сложите два слова в одно (без пробела).",
      items: [
        { s: "❄️ snow + 👨 man = ___", a: ["snowman"] },
        { s: "❄️ snow + ⚽ ball = ___", a: ["snowball"] },
        { s: "🫚 ginger + 🍞 bread = ___", a: ["gingerbread"] },
        { s: "🔥 fire + 📍 place = ___", a: ["fireplace"] },
        { s: "❄️ snow + ⛈️ storm = ___", a: ["snowstorm"] }
      ] },
    { type: "quiz", title: "Christmas jokes", intro: "Выберите «правильную» концовку шутки. Игра слов — тоже английский!",
      items: [
        { q: "What do snowmen eat for breakfast?", o: ["Snowflakes!", "Pancakes!", "Nothing!"], a: 0, why: "Игра слов: corn flakes → snow flakes." },
        { q: "What do you call a reindeer with no eyes?", o: ["No idea!", "Blind deer!", "Rudi!"], a: 0, why: "No idea звучит как no-eye deer — «олень без глаз»." },
        { q: "What is Santa's favourite type of music?", o: ["Rock", "Wrap music!", "Jazz"], a: 1, why: "Wrap (заворачивать подарки) звучит как rap." },
        { q: "What do you call a snowman in July?", o: ["A puddle!", "A summer man!", "A cold man!"], a: 0, why: "Летом снеговик — просто лужа (a puddle)." }
      ] },
    { type: "open", bonus: true, title: "Make your own rebus",
      prompt: "Придумайте свой ребус из эмодзи для фразы на английском (и напишите разгадку). Например: 🎄 + 🎁 + 😴 = Presents under the tree while everyone is asleep.",
      phrases: ["My rebus: …", "Answer: …"] }
  ]
},

/* ───────────── 12 ───────────── */
12: {
  title: "Phrasal Verbs: Getting Ready",
  emoji: "🎀",
  tag: "Phrasal verbs",
  minutes: 13,
  intro: "Готовимся к празднику с фразовыми глаголами: ставим ёлку, упаковываем подарки, зовём гостей.",
  steps: [
    { type: "learn", title: "10 phrasal verbs",
      cards: [
        { en: "put up", ru: "поставить, повесить (ёлку, украшения)", ex: "We put up the tree on 20 December.", e: "🎄" },
        { en: "take down", ru: "снять, убрать (после праздников)", ex: "We take down the decorations in January.", e: "📦" },
        { en: "wrap up", ru: "упаковать (подарок)", ex: "I need to wrap up these presents.", e: "🎁" },
        { en: "pick out", ru: "выбрать", ex: "Help me pick out a present for Mum.", e: "👉" },
        { en: "hang up", ru: "повесить", ex: "Hang up your stocking by the fireplace.", e: "🧦" },
        { en: "invite over", ru: "пригласить к себе домой", ex: "Let's invite our neighbours over.", e: "🏡" },
        { en: "stock up on", ru: "запастись", ex: "We stocked up on food before the holidays.", e: "🛒" },
        { en: "dress up", ru: "нарядиться", ex: "Everyone dressed up for the party.", e: "👗" },
        { en: "light up", ru: "засветиться, осветить", ex: "The whole street lights up at night.", e: "💡" },
        { en: "run out of", ru: "закончиться (у кого-то)", ex: "We've run out of sugar!", e: "🫙" }
      ] },
    { type: "match", title: "Find the pairs",
      pairs: [["put up", "поставить (ёлку)"], ["wrap up", "упаковать"], ["pick out", "выбрать"], ["run out of", "закончиться"], ["dress up", "нарядиться"], ["stock up on", "запастись"]] },
    { type: "gap", title: "One small word", intro: "Впишите недостающее слово: up · down · out · over · on · of",
      items: [
        { s: "We always put ___ the tree on 20 December.", a: ["up"] },
        { s: "In January we take ___ the decorations.", a: ["down"] },
        { s: "We ran out ___ sugar, so I couldn't bake cookies.", a: ["of"] },
        { s: "Let's invite our friends ___ for dinner.", a: ["over"] },
        { s: "Can you help me pick ___ a present for Dad?", a: ["out"] },
        { s: "We need to stock up ___ candles.", a: ["on"] }
      ] },
    { type: "open", title: "My preparations",
      prompt: "Представьте, что вы готовитесь к празднику: подарки, ёлка, гости, ужин. Опишите подготовку, используя минимум 5 фразовых глаголов.",
      phrases: ["First, I'm going to put up…", "Then I'll pick out…", "I always wrap up…", "We'll invite … over", "I hope we don't run out of…"] }
  ]
},

/* ───────────── 13 ───────────── */
13: {
  title: "Home Alone: The Man of the House",
  emoji: "🛒",
  tag: "Movie Club · Episode 3",
  minutes: 25,
  intro: "Оказывается, жить одному — это не только пицца и мультики. Кевин сам ходит в магазин и стирает. Учим лексику покупок и домашних дел.",
  steps: [
    { type: "watch", title: "🎬 Watch the scene", time: "", link: "",
      scene: "Кевин учится жить самостоятельно: идёт в магазин за продуктами, разговаривает с кассиром, несёт пакеты домой, занимается стиркой и готовит себе ужин.",
      questions: ["What is on Kevin's shopping list?", "What does the cashier ask him?", "What happens to his shopping bags on the way home?", "What does he have for dinner?"] },
    { type: "quiz", title: "Story time · True or False?",
      text: "Kevin soon understands that being alone is not only fun. He has to take care of himself. He takes a shower, tidies the house and even goes to the supermarket on his own. He writes a shopping list: milk, orange juice, frozen dinners, washing powder and a new toothbrush. At the checkout the cashier asks him if he is alone. Kevin doesn't want anyone to know the truth, so he gives a clever answer and doesn't say that he is alone. He pays, carries the heavy bags home through the snow and then does the laundry. \"I'm the man of the house now,\" he thinks proudly.",
      items: [
        { q: "Kevin only plays and never does any chores.", o: ["True", "False"], a: 1 },
        { q: "He writes a shopping list.", o: ["True", "False"], a: 0 },
        { q: "He tells the cashier that he is home alone.", o: ["True", "False"], a: 1 },
        { q: "He carries the bags home himself.", o: ["True", "False"], a: 0 },
        { q: "In the end he feels proud of himself.", o: ["True", "False"], a: 0 }
      ] },
    { type: "match", title: "Household chores", intro: "Домашние дела: соедините пары.",
      pairs: [["do the laundry", "стирать"], ["do the washing-up", "мыть посуду"], ["take out the rubbish", "выносить мусор"], ["make the bed", "заправлять кровать"], ["do the shopping", "ходить за продуктами"], ["vacuum the floor", "пылесосить"]] },
    { type: "quiz", title: "A bottle of… a loaf of…",
      items: [
        { q: "a … of milk", o: ["carton", "loaf", "bar"], a: 0 },
        { q: "a … of bread", o: ["jar", "loaf", "can"], a: 1 },
        { q: "a … of chocolate", o: ["bar", "bottle", "bag"], a: 0 },
        { q: "a … of honey", o: ["loaf", "jar", "packet"], a: 1 },
        { q: "a … of orange juice", o: ["bottle", "bar", "slice"], a: 0 },
        { q: "a … of biscuits", o: ["packet", "loaf", "jar"], a: 0 }
      ] },
    { type: "order", title: "At the checkout", intro: "Соберите фразы, которые пригодятся в магазине.",
      items: [
        { t: "How much is it altogether?", ru: "Сколько всего?" },
        { t: "Can I pay by card?", ru: "Можно оплатить картой?" },
        { t: "Here is your change", ru: "Вот ваша сдача." },
        { t: "Do you need a bag?", ru: "Вам нужен пакет?" }
      ] },
    { type: "open", bonus: true, title: "Christmas dinner list",
      prompt: "Write a shopping list for a festive dinner for 6 people: 8 items with quantities.",
      phrases: ["two bottles of…", "a kilo of…", "a packet of…", "a jar of…", "a dozen eggs"] }
  ]
},

/* ───────────── 14 ───────────── */
14: {
  title: "Secret Word",
  emoji: "🕵️",
  tag: "Riddles",
  minutes: 10,
  intro: "Угадайте слово по трём подсказкам. Читайте внимательно: все подсказки на английском!",
  steps: [
    { type: "gap", title: "Three clues", intro: "Впишите загаданное слово.",
      items: [
        { s: "It's cold. It's white. You can build a man out of it. → ___", a: ["snow"] },
        { s: "It has needles but it can't sew. People decorate it in December. → ___", a: ["tree", "christmas tree", "fir", "fir tree", "a tree", "a christmas tree"] },
        { s: "They pull Santa's sleigh. They have antlers. They live in the cold North. → ___", a: ["reindeer"] },
        { s: "It looks like a big sock. You hang it by the fireplace. Santa fills it with sweets. → ___", a: ["stocking", "a stocking"] },
        { s: "It's round. It's made of green branches. It hangs on the front door. → ___", a: ["wreath", "a wreath"] },
        { s: "You wear them on your hands. They keep you warm. They have one place for the thumb. → ___", a: ["mittens", "mitten", "gloves"] },
        { s: "It falls from the sky. It's tiny and white. No two are the same. → ___", a: ["snowflake", "a snowflake", "snowflakes"] }
      ] },
    { type: "quiz", title: "Classic riddles",
      items: [
        { q: "What falls in winter but never gets hurt?", o: ["Snow", "A skier", "A sledge"], a: 0 },
        { q: "What has hands but can't clap? (It is very important on 31 December!)", o: ["A snowman", "A clock", "A glove"], a: 1 },
        { q: "What gets wetter the more it dries?", o: ["A towel", "Ice", "A mitten"], a: 0 },
        { q: "What has a neck but no head? (You open it on New Year's Eve!)", o: ["A bottle", "A snowman", "A scarf"], a: 0 }
      ] },
    { type: "open", bonus: true, title: "Describe & guess",
      prompt: "Загадайте рождественское слово и опишите его тремя подсказками, не называя. Потом загадайте его друзьям или своему преподавателю!",
      phrases: ["It's…", "You can find it…", "People use it to…", "It looks like…"] }
  ]
},

/* ───────────── 15 ───────────── */
15: {
  title: "Spot the Mistake",
  emoji: "✏️",
  tag: "Grammar check",
  minutes: 12,
  intro: "Маленькая Люси написала письмо Санте, но наделала ошибок. Помогите ей! В каждой строке выберите правильный вариант.",
  steps: [
    { type: "learn", title: "Quick reminder",
      cards: [
        { en: "he / she / it + -s", ru: "в Present Simple: she lives, he wants", ex: "My brother wants a bike.", e: "➕" },
        { en: "don't / doesn't", ru: "I/we/they don't · he/she/it doesn't", ex: "We don't have a chimney.", e: "🚫" },
        { en: "irregular past", ru: "write → wrote, go → went, make → made", ex: "Yesterday I wrote a letter.", e: "⏮️" },
        { en: "a + adjective + noun", ru: "не забываем артикль", ex: "I was a very good girl.", e: "🅰️" }
      ] },
    { type: "quiz", title: "Lucy's letter", intro: "Какой вариант правильный?",
      items: [
        { q: "Line 1", o: ["Dear Santa, my name are Lucy.", "Dear Santa, my name is Lucy."], a: 1 },
        { q: "Line 2", o: ["I am eight years old and I live in London.", "I am eight years old and I lives in London."], a: 0 },
        { q: "Line 3", o: ["This year I was very good girl.", "This year I was a very good girl."], a: 1 },
        { q: "Line 4", o: ["I help my mum every day.", "I helps my mum every day."], a: 0 },
        { q: "Line 5", o: ["Yesterday I write my first letter to you.", "Yesterday I wrote my first letter to you."], a: 1 },
        { q: "Line 6", o: ["My brother want a bike.", "My brother wants a bike."], a: 1 },
        { q: "Line 7", o: ["We doesn't have a chimney, so please use the door.", "We don't have a chimney, so please use the door."], a: 1 },
        { q: "Line 8", o: ["My grandma loves chocolate.", "My grandma is love chocolate."], a: 0 },
        { q: "Line 9 ⭐", o: ["I have never seen a real reindeer.", "I have never saw a real reindeer."], a: 0 },
        { q: "Line 10 ⭐", o: ["If you will come, I will leave you some cookies.", "If you come, I will leave you some cookies."], a: 1, why: "После if в будущем значении — Present Simple." }
      ] },
    { type: "open", title: "Your letter to Santa",
      prompt: "Write your own short letter to Santa (5–6 sentences). Проверьте себя по сегодняшним правилам!",
      phrases: ["Dear Santa,", "My name is… and I live in…", "This year I…", "I would like…", "Love, …"] }
  ]
},

/* ───────────── 16 ───────────── */
16: {
  title: "Christmas Around the World",
  emoji: "🌍",
  tag: "Reading",
  minutes: 13,
  intro: "Как празднуют в разных странах? Читаем, проверяем понимание и сравниваем с нашими традициями.",
  steps: [
    { type: "quiz", title: "Read and answer · True or False?",
      text: "In Britain, families pull Christmas crackers at dinner. Inside each cracker there is a paper crown, a small toy and a silly joke. The next day, 26 December, is called Boxing Day, and many people go shopping because of the big sales. In the USA, children leave cookies and milk for Santa, and some streets have so many lights that people drive from other towns to see them. Germany is famous for its Christmas markets, where people drink hot drinks and buy handmade toys. In Australia, Christmas is in summer, so many families have a barbecue on the beach! In Russia, the main winter holiday is New Year's Eve: Ded Moroz and his granddaughter Snegurochka bring presents, and Orthodox Christmas is on 7 January. And in Japan, a very popular Christmas dinner is… fried chicken!",
      items: [
        { q: "British people find a paper crown inside a Christmas cracker.", o: ["True", "False"], a: 0 },
        { q: "Boxing Day is on 24 December.", o: ["True", "False"], a: 1 },
        { q: "American children leave cookies and milk for Santa.", o: ["True", "False"], a: 0 },
        { q: "Christmas markets are famous in Germany.", o: ["True", "False"], a: 0 },
        { q: "In Australia, Christmas is in winter.", o: ["True", "False"], a: 1 },
        { q: "In Russia, Orthodox Christmas is on 7 January.", o: ["True", "False"], a: 0 },
        { q: "In Japan, many people eat fried chicken at Christmas.", o: ["True", "False"], a: 0 }
      ] },
    { type: "match", title: "Country ↔ tradition",
      pairs: [["Britain", "Christmas crackers"], ["the USA", "cookies and milk for Santa"], ["Germany", "Christmas markets"], ["Australia", "a barbecue on the beach"], ["Russia", "Ded Moroz on New Year's Eve"], ["Japan", "fried chicken"]] },
    { type: "open", title: "Our tradition",
      prompt: "Describe one winter holiday tradition in your family (4–5 sentences).",
      phrases: ["In my family we always…", "On New Year's Eve we…", "My favourite tradition is…", "It's special because…"] }
  ]
},

/* ───────────── 17 ───────────── */
17: {
  title: "Would You Rather?",
  emoji: "🤔",
  tag: "Speaking",
  minutes: 12,
  intro: "Любимая разговорная игра! Сначала немного грамматики, потом — выбираем и объясняем свой выбор.",
  steps: [
    { type: "learn", title: "Useful phrases",
      cards: [
        { en: "I'd rather + verb", ru: "я бы лучше… (без to!)", ex: "I'd rather stay at home.", e: "🏠" },
        { en: "I'd rather … than …", ru: "я бы скорее…, чем…", ex: "I'd rather watch a film than go out.", e: "🎬" },
        { en: "I'd prefer to + verb", ru: "я бы предпочёл (с to)", ex: "I'd prefer to travel by train.", e: "🚆" },
        { en: "On the one hand… on the other hand…", ru: "с одной стороны… с другой стороны…", ex: "On the one hand, it's fun. On the other hand, it's cold.", e: "⚖️" },
        { en: "It depends.", ru: "Зависит от обстоятельств.", ex: "It depends on the weather.", e: "🤷" }
      ] },
    { type: "quiz", title: "Grammar check",
      items: [
        { q: "I'd rather … at home tonight.", o: ["stay", "to stay", "staying"], a: 0 },
        { q: "I'd prefer … by plane.", o: ["travel", "to travel", "travelling"], a: 1 },
        { q: "Would you rather build a snowman … have a snowball fight?", o: ["or", "than", "and"], a: 0 },
        { q: "I'd rather read a book … watch TV.", o: ["or", "than", "that"], a: 1 }
      ] },
    { type: "open", title: "Choose and explain",
      prompt: "Выберите 3 вопроса и ответьте на каждый минимум тремя предложениями (письменно или вслух):\n\n• Would you rather live in a gingerbread house or an ice castle?\n• Would you rather spend Christmas with Santa or with a grumpy green monster who hates Christmas?\n• Would you rather receive 100 small presents or one expensive gift?\n• Would you rather have Christmas every month or your birthday every week?\n• Would you rather be home alone for a week or travel with 15 relatives?\n• Would you rather never feel cold or never feel hot again?",
      phrases: ["I'd rather… because…", "On the one hand… On the other hand…", "To be honest, …", "It depends on…"] }
  ]
},

/* ───────────── 18 ───────────── */
18: {
  title: "Home Alone: Defend the House",
  emoji: "🪤",
  tag: "Movie Club · Episode 4",
  minutes: 26,
  intro: "Двое грабителей хотят пробраться в дом. Но Кевин придумал план! Учим лексику ловушек, падений и предлоги места.",
  steps: [
    { type: "learn", title: "Action words",
      cards: [
        { en: "a burglar", ru: "грабитель (вламывается в дом)", ex: "Two burglars wanted to rob the house.", e: "🦹" },
        { en: "to break in(to)", ru: "вломиться", ex: "They planned to break into the house at nine.", e: "🚪" },
        { en: "a trap / to set a trap", ru: "ловушка / поставить ловушку", ex: "Kevin set traps all over the house.", e: "🪤" },
        { en: "slippery", ru: "скользкий", ex: "The steps were icy and slippery.", e: "🧊" },
        { en: "to slip", ru: "поскользнуться", ex: "He slipped on the ice.", e: "💫" },
        { en: "to trip over", ru: "споткнуться о", ex: "He tripped over a toy car.", e: "🚗" },
        { en: "to defend", ru: "защищать", ex: "Kevin decided to defend his home.", e: "🛡️" },
        { en: "the basement", ru: "подвал", ex: "The scary boiler is in the basement.", e: "🔦" }
      ] },
    { type: "watch", title: "🎬 Watch the scene", time: "", link: "",
      scene: "Кевин узнаёт о планах грабителей, рисует план защиты дома и расставляет ловушки, а вечером грабители пытаются попасть внутрь. Финальная часть фильма.",
      questions: ["What time do the burglars plan to come?", "Name 3 traps that Kevin sets.", "Which trap do you think is the funniest?", "Where does Kevin go at the end of the chase?"] },
    { type: "quiz", title: "Story time",
      text: "Two burglars are going from house to house while families are away for Christmas. Kevin hears them talking: they plan to break into his house at nine o'clock. Kevin is scared, but he decides to defend his home. He draws a plan and sets traps everywhere. He pours water on the front steps so that it freezes and becomes slippery. He puts toy cars on the floor so that the burglars trip over them. When the burglars try to get in, they slip, fall and shout… but they don't give up!",
      items: [
        { q: "When do the burglars plan to break in?", o: ["At nine o'clock", "At midnight", "In the morning"], a: 0 },
        { q: "Why are the front steps slippery?", o: ["Kevin poured water on them", "It was raining", "Somebody spilled oil"], a: 0 },
        { q: "What are the toy cars for?", o: ["To play with", "To make the burglars trip", "To sell"], a: 1 },
        { q: "The burglars … easily.", o: ["give up", "don't give up"], a: 1 },
        { q: "The toy cars are … the floor.", o: ["on", "in", "at"], a: 0 },
        { q: "Kevin is hiding … the bed.", o: ["under", "on", "between"], a: 0 },
        { q: "One burglar is standing … the door, outside.", o: ["behind", "among", "above"], a: 0 }
      ] },
    { type: "gap", title: "Fill the gaps", intro: "slippery · break · tripped · set · defend",
      items: [
        { s: "Be careful! The ice is very ___ .", a: ["slippery"] },
        { s: "Somebody tried to ___ into our house last night!", a: ["break"] },
        { s: "He ___ over a toy and fell down.", a: ["tripped"] },
        { s: "Kevin ___ a trap in the kitchen.", a: ["set"] },
        { s: "It's my house and I'm going to ___ it!", a: ["defend"] }
      ] },
    { type: "open", bonus: true, title: "⭐ Your (funny and safe) plan",
      prompt: "If burglars came to your house, what would you do? Write 3–4 sentences with If… I would…",
      phrases: ["If burglars came, I would…", "First, I would…", "Then I would…", "Of course, I would call the police!"] }
  ]
},

/* ───────────── 19 ───────────── */
19: {
  title: "Winter Idioms · Part 2",
  emoji: "❄️",
  tag: "Idioms",
  minutes: 12,
  intro: "Холодные, снежные и ледяные идиомы. Носители используют их круглый год!",
  steps: [
    { type: "learn", title: "Cool idioms",
      cards: [
        { en: "to break the ice", ru: "растопить лёд, разрядить обстановку", ex: "He told a joke to break the ice.", e: "🧊" },
        { en: "to be snowed under", ru: "быть заваленным делами", ex: "I'm snowed under with work before the holidays.", e: "🏔️" },
        { en: "to give someone the cold shoulder", ru: "холодно игнорировать кого-то", ex: "After the argument she gave me the cold shoulder.", e: "🥶" },
        { en: "to have a whale of a time", ru: "отлично провести время", ex: "We had a whale of a time at the party.", e: "🐋" },
        { en: "to cost an arm and a leg", ru: "стоить целое состояние", ex: "That present cost an arm and a leg!", e: "💸" },
        { en: "to put something on ice", ru: "отложить (план)", ex: "Let's put the project on ice until January.", e: "⏸️" },
        { en: "the tip of the iceberg", ru: "верхушка айсберга", ex: "These problems are just the tip of the iceberg.", e: "🗻" }
      ] },
    { type: "match", title: "Idiom ↔ перевод",
      pairs: [["break the ice", "разрядить обстановку"], ["snowed under", "завален делами"], ["the cold shoulder", "холодное игнорирование"], ["a whale of a time", "отлично провести время"], ["an arm and a leg", "очень дорого"], ["on ice", "отложить"]] },
    { type: "quiz", title: "Which idiom fits?",
      items: [
        { q: "Nobody was talking at the party, so I played a game to …", o: ["break the ice", "put it on ice", "cost an arm and a leg"], a: 0 },
        { q: "Sorry, I can't meet you. I'm … with homework.", o: ["snowed under", "a whale of a time", "the tip of the iceberg"], a: 0 },
        { q: "The kids had … at the skating rink.", o: ["the cold shoulder", "a whale of a time", "snowed under"], a: 1 },
        { q: "A new phone? It … !", o: ["broke the ice", "cost an arm and a leg", "was on ice"], a: 1 },
        { q: "We don't have money now, so let's put our trip … .", o: ["on ice", "under snow", "in the cold"], a: 0 },
        { q: "Why is she ignoring me? She's giving me … .", o: ["a whale of a time", "the cold shoulder", "the tip of the iceberg"], a: 1 }
      ] },
    { type: "open", bonus: true, title: "Your week",
      prompt: "Describe your week using at least 2 idioms from today.",
      phrases: ["This week I'm snowed under with…", "On Saturday I had a whale of a time…", "… cost an arm and a leg"] }
  ]
},

/* ───────────── 20 ───────────── */
20: {
  title: "Christmas Anagrams",
  emoji: "🔤",
  tag: "Word games",
  minutes: 11,
  intro: "Буквы перепутались в праздничной суете! Соберите слова, а потом проверьте, какие слова «дружат» друг с другом.",
  steps: [
    { type: "scramble", title: "Anagrams", intro: "Соберите слово по подсказке.",
      items: [
        { w: "angel", h: "Сидит на верхушке ёлки, с крыльями" }, { w: "candle", h: "Свеча" },
        { w: "carol", h: "Рождественская песня" }, { w: "frost", h: "Мороз" },
        { w: "holly", h: "Остролист: красные ягоды, колючие листья" }, { w: "present", h: "Подарок" },
        { w: "sledge", h: "Санки" }, { w: "cookie", h: "Печенье" }
      ] },
    { type: "quiz", title: "Word partners", intro: "Какой глагол подходит? Это коллокации — слова, которые всегда «ходят парой».",
      items: [
        { q: "… a wish", o: ["make", "do", "take"], a: 0 },
        { q: "… a snowman", o: ["build", "do", "play"], a: 0 },
        { q: "… carols", o: ["say", "sing", "tell"], a: 1 },
        { q: "… the tree", o: ["decorate", "dress", "paint"], a: 0 },
        { q: "… a toast", o: ["do", "make", "give up"], a: 1 },
        { q: "… a party", o: ["make", "throw", "do"], a: 1, why: "Throw a party — устроить вечеринку (можно и have a party)." },
        { q: "… a snowball fight", o: ["have", "make", "do"], a: 0 }
      ] },
    { type: "open", bonus: true, title: "5-second challenge",
      prompt: "Засеките 5 секунд и назовите вслух 5 рождественских слов на английском. Потом ещё раз: 5 слов о зиме. Запишите их сюда.",
      phrases: [] }
  ]
},

/* ───────────── 21 ───────────── */
21: {
  title: "Christmas Escape Room",
  emoji: "🔐",
  tag: "Escape room",
  minutes: 12,
  intro: "Мастерская Санты заперта, а эльфы потеряли ключ! Решите 5 загадок: первая буква каждого ответа — часть секретного кода. Соберите код и откройте дверь.",
  steps: [
    { type: "gap", title: "Room 1–5", code: true, intro: "Каждый правильный ответ даёт букву кода.",
      items: [
        { s: "🧤 Riddle: You wear them on your hands. They keep your fingers warm. → ___", a: ["mittens", "mitten"] },
        { s: "🔤 Anagram: L-E-G-N-A. It sits on top of the tree and has wings. → ___", a: ["angel"] },
        { s: "🎁 Synonym: another word for \"present\". → ___", a: ["gift"] },
        { s: "🧊 Frozen water. → ___", a: ["ice"] },
        { s: "🏠 Santa comes down the ___ on Christmas Eve.", a: ["chimney"] }
      ] },
    { type: "gap", title: "The door", showCode: true, intro: "Соберите первые буквы ответов и введите код (одно слово). Подсказка: без неё не бывает Рождества!",
      items: [ { s: "The secret code is: ___", a: ["magic"] } ] },
    { type: "quiz", bonus: true, title: "⭐ Elf's last puzzle",
      items: [
        { q: "An elf has 3 boxes. Each box has 4 presents. He gives away half of the presents. How many presents does he have now?", o: ["Six", "Eight", "Four"], a: 0 },
        { q: "Today is Monday. Christmas is in 10 days. What day of the week is Christmas?", o: ["Wednesday", "Thursday", "Friday"], a: 1 },
        { q: "Which word is the odd one out?", o: ["snow", "ice", "frost", "sand"], a: 3 }
      ] }
  ]
},

/* ───────────── 22 ───────────── */
22: {
  title: "Christmas Kitchen",
  emoji: "🍪",
  tag: "Food & cooking",
  minutes: 13,
  intro: "Печём имбирное печенье! Учим продукты, глаголы готовки и разбираемся с much / many.",
  steps: [
    { type: "learn", title: "In the kitchen",
      cards: [
        { en: "flour", ru: "мука", ex: "We need 300 grams of flour.", e: "🌾" },
        { en: "butter", ru: "сливочное масло", ex: "Add some soft butter.", e: "🧈" },
        { en: "cinnamon", ru: "корица", ex: "Gingerbread smells of ginger and cinnamon.", e: "🤎" },
        { en: "dough", ru: "тесто", ex: "The dough is too sticky.", e: "🫓" },
        { en: "to roll out", ru: "раскатать", ex: "Roll out the dough.", e: "🥖" },
        { en: "to bake", ru: "печь", ex: "Bake the cookies for 10 minutes.", e: "♨️" },
        { en: "an oven", ru: "духовка", ex: "Put the tray in the oven.", e: "🔥" },
        { en: "icing", ru: "глазурь", ex: "Decorate the cookies with white icing.", e: "🧁" }
      ] },
    { type: "order", title: "Gingerbread recipe", intro: "Расставьте шаги рецепта по порядку.",
      items: [ { parts: [
        "Mix the flour, ginger and cinnamon.",
        "Add the butter, sugar and honey.",
        "Make a soft dough.",
        "Roll out the dough.",
        "Cut out stars and little men.",
        "Bake for 10 minutes.",
        "Decorate with icing."
      ], ru: "Шаги рецепта" } ] },
    { type: "quiz", title: "Much or many?",
      items: [
        { q: "How … sugar do we need?", o: ["much", "many"], a: 0 },
        { q: "How … eggs do we need?", o: ["much", "many"], a: 1 },
        { q: "There isn't … flour left.", o: ["much", "many"], a: 0 },
        { q: "Add a little … .", o: ["cinnamon", "cookies"], a: 0, why: "A little — с неисчисляемыми, a few — с исчисляемыми." },
        { q: "We baked a … cookies.", o: ["few", "little"], a: 0 }
      ] },
    { type: "gap", title: "Kitchen check",
      items: [
        { s: "Put the tray in the ___ (духовка).", a: ["oven"] },
        { s: "The ___ (тесто) is ready. Let's roll it out!", a: ["dough"] },
        { s: "I always ___ (печь) cookies at Christmas.", a: ["bake"] }
      ] }
  ]
},

/* ───────────── 23 ───────────── */
23: {
  title: "Rhyme Time",
  emoji: "🎶",
  tag: "Poetry & pronunciation",
  minutes: 11,
  intro: "Сочиняем рождественские стихи! Рифмы помогают запоминать слова и тренируют произношение.",
  steps: [
    { type: "match", title: "Find the rhyme",
      pairs: [["snow", "glow"], ["tree", "free"], ["bell", "tell"], ["night", "light"], ["star", "far"], ["cake", "make"]] },
    { type: "gap", title: "Finish the poem", intro: "Допишите стихотворение. Слова: snow · glow · tree · be · night · light",
      items: [
        { s: "Outside the window falls the ___ ,", a: ["snow"] },
        { s: "And candles in the windows ___ .", a: ["glow"] },
        { s: "We put a star upon the ___ ,", a: ["tree"] },
        { s: "And sing as happy as can ___ .", a: ["be"] },
        { s: "The bells are ringing through the ___ ,", a: ["night"] },
        { s: "The town is full of warm, soft ___ .", a: ["light"] }
      ] },
    { type: "listen", say: true, title: "Tongue twisters", intro: "Нажмите 🔊, послушайте и повторите каждую скороговорку 3 раза — сначала медленно, потом быстро. Затем впишите её по памяти.",
      items: [
        { t: "Santa's sleigh slides on slippery snow." },
        { t: "Five fat frogs fly past fast." },
        { t: "Twelve twins twirled twelve twigs." }
      ] },
    { type: "open", bonus: true, title: "Your poem",
      prompt: "Write your own 2 or 4 lines with a rhyme about winter or Christmas.",
      phrases: ["snow – go – know", "tree – me – see", "night – bright – white", "cold – gold – old"] }
  ]
},

/* ───────────── 24 ───────────── */
24: {
  title: "Home Alone: Christmas Eve",
  emoji: "⛪",
  tag: "Movie Club · Episode 5",
  minutes: 25,
  intro: "Сочельник. Кевин узнаёт, что «страшный» сосед на самом деле добрый и одинокий человек. Говорим о чувствах и отношениях.",
  steps: [
    { type: "learn", title: "Feelings & relationships",
      cards: [
        { en: "to be afraid of", ru: "бояться (кого-то, чего-то)", ex: "All the kids were afraid of the old man.", e: "😨" },
        { en: "a rumour", ru: "слух", ex: "There were scary rumours about him.", e: "🗣️" },
        { en: "lonely", ru: "одинокий (грустно одному)", ex: "He was kind but very lonely.", e: "🥀" },
        { en: "to judge by appearance", ru: "судить по внешности", ex: "Never judge people by appearance.", e: "👀" },
        { en: "to make up (with)", ru: "помириться (с)", ex: "Call your son and make up with him!", e: "🤝" },
        { en: "to forgive", ru: "простить", ex: "It's Christmas. Forgive him.", e: "💛" }
      ] },
    { type: "watch", title: "🎬 Watch the scene", time: "", link: "",
      scene: "Сочельник: Кевин заходит в церковь, где поёт хор, и впервые по-настоящему разговаривает со своим «страшным» соседом.",
      questions: ["How does Kevin feel at the beginning of the scene?", "What does Kevin tell the neighbour about himself?", "What is the neighbour's problem with his son?", "What advice does Kevin give?"] },
    { type: "quiz", title: "Story time",
      text: "All the kids in the street are afraid of Kevin's old neighbour. There are scary rumours about him, and Kevin always runs away when he sees him. On Christmas Eve Kevin goes into a church and sees the old man there. They start talking, and Kevin understands that the neighbour is a kind and lonely person. Years ago he had an argument with his son, and now they don't speak. Kevin gives him advice: \"Just call him. Make up with him — it's Christmas!\" The old man smiles. Later, when Kevin is in real trouble, the neighbour helps him.",
      items: [
        { q: "Why are the kids afraid of the neighbour?", o: ["Because of the rumours", "Because he shouts at them", "Because he has a big dog"], a: 0 },
        { q: "Where do Kevin and the neighbour talk?", o: ["In a shop", "In a church", "At the airport"], a: 1 },
        { q: "What is the neighbour really like?", o: ["Kind and lonely", "Angry and dangerous", "Funny and rich"], a: 0 },
        { q: "What is Kevin's advice?", o: ["To move to another town", "To make up with his son", "To buy a present"], a: 1 },
        { q: "\"Lonely\" means…", o: ["sad because you are alone", "the only one", "lovely"], a: 0 }
      ] },
    { type: "quiz", title: "Afraid OF, angry WITH…",
      items: [
        { q: "Kevin was afraid … the basement.", o: ["of", "from", "about"], a: 0 },
        { q: "His mum was angry … him.", o: ["on", "with", "at about"], a: 1 },
        { q: "Don't judge people … appearance.", o: ["by", "on", "from"], a: 0 },
        { q: "He wants to make up … his son.", o: ["with", "to", "for"], a: 0 }
      ] },
    { type: "open", bonus: true, title: "A message",
      prompt: "Write a short Christmas message to someone you want to thank or make up with (3–4 sentences).",
      phrases: ["I just wanted to say…", "I'm sorry that…", "Thank you for…", "I hope we…", "Merry Christmas!"] }
  ]
},

/* ───────────── 25 · GIFT ───────────── */
25: {
  title: "Christmas Gift Day",
  emoji: "🎁",
  tag: "Christmas Day · Подарок",
  minutes: 10,
  gift: true,
  intro: "С Рождеством! Сегодня особенное окошко: учимся красиво поздравлять на английском, а в конце вас ждёт настоящий подарок от преподавателя.",
  steps: [
    { type: "learn", title: "Greetings",
      cards: [
        { en: "Merry Christmas and a Happy New Year!", ru: "Счастливого Рождества и Нового года!", ex: "Classic, for everyone.", e: "🎄" },
        { en: "Season's Greetings!", ru: "С праздниками! (нейтрально, для коллег)", ex: "Season's Greetings from all of us!", e: "💼" },
        { en: "Wishing you a magical Christmas!", ru: "Желаю волшебного Рождества!", ex: "Wishing you and your family a magical Christmas!", e: "✨" },
        { en: "All the best for 2027!", ru: "Всего наилучшего в 2027 году!", ex: "All the best for 2027 — see you soon!", e: "🥂" },
        { en: "Warm wishes / With love", ru: "С тёплыми пожеланиями / С любовью", ex: "Warm wishes, Anna", e: "💌" }
      ] },
    { type: "quiz", title: "Who gets which card?",
      items: [
        { q: "A card for your boss:", o: ["Season's Greetings and all the best for 2027!", "Love you loads, bestie!!!"], a: 0 },
        { q: "A card for your best friend:", o: ["Yours faithfully, …", "Merry Christmas, you're the best! Love, …"], a: 1 },
        { q: "The usual ending of a card for family:", o: ["With love,", "Regards,"], a: 0 },
        { q: "Wishing you … happy New Year!", o: ["a", "the", "—"], a: 0 }
      ] },
    { type: "open", title: "Write a card",
      prompt: "Write a Christmas card to someone special (3–4 lines). You can send it to them today!",
      phrases: ["Dear …,", "Wishing you…", "Thank you for…", "All the best for 2027!", "With love, …"] },
    { type: "gift", title: "Your gift 🎁" }
  ]
},

/* ───────────── 26 ───────────── */
26: {
  title: "Boxing Day Sales",
  emoji: "🛍️",
  tag: "Shopping",
  minutes: 12,
  intro: "26 декабря в Великобритании — Boxing Day и большие распродажи. Учимся покупать, примерять и возвращать вещи на английском.",
  steps: [
    { type: "learn", title: "Shopping words",
      cards: [
        { en: "a sale / on sale", ru: "распродажа / по скидке", ex: "This coat is on sale.", e: "🏷️" },
        { en: "a bargain", ru: "выгодная покупка", ex: "Only £10? What a bargain!", e: "💰" },
        { en: "to try on", ru: "примерить", ex: "Can I try on this jumper?", e: "👕" },
        { en: "a fitting room", ru: "примерочная", ex: "Where is the fitting room?", e: "🚪" },
        { en: "it fits / it suits me", ru: "подходит по размеру / мне идёт", ex: "It fits, but it doesn't suit me.", e: "🪞" },
        { en: "a receipt", ru: "чек", ex: "Keep the receipt!", e: "🧾" },
        { en: "a refund / to exchange", ru: "возврат денег / обменять", ex: "Can I get a refund or exchange it?", e: "🔄" }
      ] },
    { type: "quiz", title: "Fit or suit?",
      items: [
        { q: "These jeans are too small. They don't … me.", o: ["fit", "suit"], a: 0 },
        { q: "Red really … you! You look great.", o: ["fits", "suits"], a: 1 },
        { q: "Only half price! It's a real … .", o: ["bargain", "receipt"], a: 0 },
        { q: "I'd like a … , please. The present was the wrong size.", o: ["refund", "fitting room"], a: 0 },
        { q: "Excuse me, can I … this dress?", o: ["try on", "try in"], a: 0 }
      ] },
    { type: "order", title: "In the shop", intro: "Соберите реплики диалога.",
      items: [
        { t: "Can I try this on, please?", ru: "Можно примерить?" },
        { t: "The fitting rooms are over there", ru: "Примерочные вон там." },
        { t: "Do you have it in a smaller size?", ru: "У вас есть размер поменьше?" },
        { t: "I'd like to exchange this jumper", ru: "Я хочу обменять этот свитер." }
      ] }
  ]
},

/* ───────────── 27 ───────────── */
27: {
  title: "Mini Dictation",
  emoji: "🎧",
  tag: "Listening",
  minutes: 12,
  intro: "Тренируем аудирование и правописание. Нажмите 🔊, послушайте фразу (можно несколько раз) и напечатайте её.",
  steps: [
    { type: "listen", title: "Listen and type", intro: "Регистр и знаки препинания не важны. Голос — синтезатор вашего браузера.",
      items: [
        { t: "It is snowing outside." },
        { t: "We are decorating the tree." },
        { t: "My brother is wrapping presents." },
        { t: "The children are building a snowman." },
        { t: "I have never been to Paris." },
        { t: "Would you like some hot chocolate?" }
      ] },
    { type: "quiz", title: "Tricky spelling",
      items: [
        { q: "Which spelling is correct?", o: ["Cristmas", "Christmas", "Chrismas"], a: 1, why: "В Christmas буква t не читается!" },
        { q: "Which spelling is correct?", o: ["receipt", "reciept", "recipt"], a: 0, why: "В receipt буква p не читается." },
        { q: "Which spelling is correct?", o: ["beautiful", "beatiful", "beautifull"], a: 0 },
        { q: "Which spelling is correct?", o: ["chimney", "chimny", "chimeny"], a: 0 },
        { q: "Which word has a silent letter?", o: ["knife", "snow", "gift"], a: 0, why: "K в knife не читается." }
      ] }
  ]
},

/* ───────────── 28 ───────────── */
28: {
  title: "Home Alone: Family Is Back",
  emoji: "🏡",
  tag: "Movie Club · Finale",
  minutes: 26,
  intro: "Счастливый финал киноклуба! Мама Кевина всеми силами пытается вернуться домой. Учим извинения и Present Perfect, а потом проверяем всю лексику «Один дома».",
  steps: [
    { type: "watch", title: "🎬 Watch the scene", time: "", link: "",
      scene: "Рождественское утро: Кевин спускается вниз, а через несколько минут домой возвращается мама, а за ней и вся семья. Последние минуты фильма.",
      questions: ["What does Kevin see when he comes downstairs?", "What are Mum's first words?", "How do the family members react?", "What do we see in the very last scene?"] },
    { type: "quiz", title: "Story time",
      text: "Meanwhile, Kevin's mum is desperately trying to get back home. All the flights are full, so she travels across the country in a van with a friendly group of musicians. On Christmas morning Kevin runs downstairs. The house is clean and decorated, but nobody is there. He feels lonely. Then he hears the door open — it's Mum! \"Merry Christmas, sweetheart. I'm so sorry,\" she says. \"I've missed you so much.\" A few minutes later the rest of the family arrive too. Everybody is happy, and nobody knows what Kevin has been through.",
      items: [
        { q: "Why can't Mum take a plane home?", o: ["All the flights are full", "She is afraid of flying", "She lost her ticket"], a: 0 },
        { q: "Who helps her get home?", o: ["A taxi driver", "A group of musicians", "Santa"], a: 1 },
        { q: "What does Mum say first?", o: ["Where were you?", "Merry Christmas. I'm so sorry.", "Clean your room!"], a: 1 },
        { q: "Does the family know about the burglars?", o: ["Yes, everything", "No, nobody knows"], a: 1 }
      ] },
    { type: "gap", title: "Present Perfect", intro: "have/has + V3. Впишите форму (можно с сокращением: I've …).",
      items: [
        { s: "I ___ (miss) you so much!", a: ["have missed", "'ve missed", "ve missed"] },
        { s: "We ___ (be) so worried about you!", a: ["have been", "'ve been", "ve been"] },
        { s: "Have you ___ (eat) anything?", a: ["eaten"] },
        { s: "Look, I ___ (clean) the whole house!", a: ["have cleaned", "'ve cleaned", "ve cleaned"] },
        { s: "She ___ (just / arrive).", a: ["has just arrived", "'s just arrived", "s just arrived"] }
      ] },
    { type: "quiz", title: "Movie Club memory check 🧠", intro: "Вспоминаем слова из всех серий киноклуба.",
      items: [
        { q: "The family … and missed the alarm.", o: ["overslept", "overcooked", "overpacked"], a: 0 },
        { q: "Kevin slept in the … .", o: ["attic", "basement", "garage"], a: 0 },
        { q: "\"I wish my family would disappear\" — it's a …", o: ["wish", "rumour", "trap"], a: 0 },
        { q: "Kevin went to the supermarket and did the … at home.", o: ["laundry", "burglar", "flight"], a: 0 },
        { q: "The icy steps were very … .", o: ["slippery", "lonely", "brave"], a: 0 },
        { q: "The neighbour wanted to … with his son.", o: ["make up", "break in", "trip over"], a: 0 },
        { q: "Two … tried to break into the house.", o: ["burglars", "relatives", "neighbours"], a: 0 }
      ] },
    { type: "open", bonus: true, title: "⭐ Your review",
      prompt: "Would you like to be home alone for a few days? Why / why not? (4–5 sentences)",
      phrases: ["I'd love to… because…", "I wouldn't like to… because…", "The best/worst thing would be…"] }
  ]
},

/* ───────────── 29 ───────────── */
29: {
  title: "New Year Resolutions",
  emoji: "🎯",
  tag: "Vision board 2027",
  minutes: 14,
  intro: "Пора строить планы! Учим, как говорить о целях, и создаём свою доску мечты на 2027 год.",
  steps: [
    { type: "learn", title: "Goals & habits",
      cards: [
        { en: "a New Year's resolution", ru: "обещание себе на Новый год", ex: "My resolution is to read more.", e: "📝" },
        { en: "to give up", ru: "бросить (привычку)", ex: "I'm going to give up sugar.", e: "🚭" },
        { en: "to take up", ru: "начать заниматься (хобби, спортом)", ex: "I'd like to take up yoga.", e: "🧘" },
        { en: "to keep / to break a resolution", ru: "сдержать / нарушить обещание", ex: "Did you keep your resolution?", e: "✅" },
        { en: "a habit", ru: "привычка", ex: "Learning 5 words a day is a good habit.", e: "🔁" },
        { en: "to be going to", ru: "собираюсь (план)", ex: "I'm going to learn English every day.", e: "🗓️" }
      ] },
    { type: "quiz", title: "Going to or will?",
      items: [
        { q: "I've decided! I … take up swimming in January.", o: ["am going to", "will"], a: 0, why: "Заранее принятое решение, план → going to." },
        { q: "— It's cold in here. — I … close the window.", o: ["'m going to", "'ll"], a: 1, why: "Решение в момент речи → will." },
        { q: "Look at those clouds! It … snow.", o: ["is going to", "will"], a: 0, why: "Видим признаки → going to." },
        { q: "I think 2027 … be a great year!", o: ["is going to", "will"], a: 1, why: "Мнение, прогноз с I think → will." },
        { q: "She wants to … smoking.", o: ["give up", "take up"], a: 0 }
      ] },
    { type: "board", title: "My 2027 English Vision Board", intro: "Заполните свою доску мечты на английском. Её можно сохранить скриншотом или распечатать.",
      fields: [
        { k: "goal", l: "My English goal" },
        { k: "place", l: "My dream destination" },
        { k: "words", l: "5 words I want to learn" },
        { k: "stop", l: "One thing I want to stop doing" },
        { k: "start", l: "One thing I want to start doing" },
        { k: "dream", l: "My biggest dream for 2027" }
      ] }
  ]
},

/* ───────────── 30 ───────────── */
30: {
  title: "The Big Memory Check",
  emoji: "🧠",
  tag: "Revision",
  minutes: 12,
  intro: "Предпоследний день! Проверяем, что вы запомнили за весь адвент. Не переживайте — это повторение, а не экзамен.",
  steps: [
    { type: "quiz", title: "Words & idioms",
      items: [
        { q: "Santa's sleigh is pulled by …", o: ["reindeer", "wreaths", "stockings"], a: 0 },
        { q: "Your card really … my day!", o: ["made", "did", "took"], a: 0 },
        { q: "I'm … with work — I can't go out.", o: ["snowed under", "full of beans", "in seventh heaven"], a: 0 },
        { q: "We put … the tree on 20 December.", o: ["up", "down", "out"], a: 0 },
        { q: "I wish I … fly!", o: ["could", "can", "will"], a: 0 },
        { q: "That phone cost an … and a leg!", o: ["arm", "eye", "ear"], a: 0 },
        { q: "I'd rather … at home.", o: ["stay", "to stay"], a: 0 },
        { q: "Boxing Day is on …", o: ["26 December", "24 December", "1 January"], a: 0 },
        { q: "Keep the … if you want a refund.", o: ["receipt", "dough", "tinsel"], a: 0 },
        { q: "\"Lonely\" means…", o: ["sad because you're alone", "very lovely", "only one"], a: 0 }
      ] },
    { type: "match", title: "Idioms marathon",
      pairs: [["break the ice", "разрядить обстановку"], ["a blessing in disguise", "к лучшему"], ["the more, the merrier", "чем больше, тем веселее"], ["a whale of a time", "отлично провести время"], ["the cold shoulder", "игнорировать"], ["make someone's day", "очень порадовать"]] },
    { type: "scramble", title: "Last anagrams",
      items: [{ w: "attic", h: "Чердак" }, { w: "burglar", h: "Грабитель" }, { w: "bargain", h: "Выгодная покупка" }, { w: "habit", h: "Привычка" }] }
  ]
},

/* ───────────── 31 ───────────── */
31: {
  title: "Grand Finale: Speak for 2 Minutes!",
  emoji: "🥂",
  tag: "New Year's Eve",
  minutes: 12,
  final: true,
  intro: "Вы дошли до последней двери! Финальное испытание: говорить по-английски целых 2 минуты. Это проще, чем кажется — у вас уже есть все слова.",
  steps: [
    { type: "open", title: "Plan your speech", timer: 0,
      prompt: "Выберите тему и набросайте 5–6 ключевых слов или фраз:\n\n• My best moment of 2026\n• How I celebrate New Year\n• My plans for 2027\n• What I learnt in this advent calendar",
      phrases: ["I'd like to talk about…", "First of all, …", "What's more, …", "For example, …", "To sum up, …"] },
    { type: "open", title: "Speak for 2 minutes!", timer: 120,
      prompt: "Нажмите «Старт» и говорите вслух 2 минуты. Можно записать себя на телефон и отправить запись преподавателю! Если остановились — используйте фразы-помощники ниже.",
      phrases: ["Let me think…", "What I mean is…", "Another thing is…", "Anyway, …", "Happy New Year!"] },
    { type: "final", title: "Your certificate 🏆" }
  ]
}

};
