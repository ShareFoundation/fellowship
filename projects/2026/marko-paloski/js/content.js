const GAME_NODES = Object.assign({
  roblox: {
    id: 'roblox',
    track: 'roblox',
    title: L('Roblox', 'Roblox'),
    intro: L(
      'Roblox is an online gaming platform that allows users to play millions of user-created games and experiences across different genres, including adventure, simulation, role-playing, and competitive games. It also enables users to create their own games, customize avatars, communicate with other players, and participate in a large social environment.',
      'Roblox е онлајн платформа за игри што им овозможува на корисниците да играат милиони игри и искуства создадени од корисници, во различни жанрови, вклучувајќи авантура, симулација, играње улоги и натпреварувачки игри. Исто така им овозможува да создаваат свои игри, да ги прилагодуваат аватари, да комуницираат со други играчи и да учествуваат во голема социјална средина.',
    ),
    facts: [
      {
        kind: 'genre',
        label: L('Genre', 'Жанр'),
        chips: [
          L('Online gaming platform', 'Онлајн платформа за игри'),
          L('User-generated content', 'Содржина од корисници'),
          L('Social gaming', 'Социјално играње'),
          L('Game creation', 'Создавање игри'),
        ],
      },
      {
        kind: 'age',
        label: L('Recommended age', 'Препорачана возраст'),
        chips: [
          L('Varies by experience', 'Зависи од искуството'),
          L('Parental guidance', 'Родителско водство'),
          L('Maturity labels', 'Ознаки за зрелост'),
          L('Parental controls', 'Родителска контрола'),
        ],
        text: L(
          'Varies by experience; parental guidance is recommended, especially for younger children. Roblox uses content maturity labels and parental controls.',
          'Зависи од искуството; се препорачува родителско водство, особено за помлади деца. Roblox користи ознаки за зрелост на содржина и родителска контрола.',
        ),
      },
      {
        kind: 'platforms',
        label: L('Available on', 'Достапно на'),
        chips: [
          L('Windows', 'Windows'),
          L('macOS', 'macOS'),
          L('PlayStation 4', 'PlayStation 4'),
          L('PlayStation 5', 'PlayStation 5'),
          L('Xbox One', 'Xbox One'),
          L('Xbox Series X/S', 'Xbox Series X/S'),
          L('Android', 'Android'),
          L('iOS', 'iOS'),
          L('ChromeOS', 'ChromeOS'),
        ],
      },
    ],
    children: ['roblox-problem', 'roblox-know'],
  },
  'roblox-problem': {
    id: 'roblox-problem',
    track: 'roblox',
    title: L('I have a problem', 'Имам проблем'),
    intro: L(
      'Pick the situation that is closest to what your child (or class) is dealing with on Roblox. These 15 cases follow the parent and educator toolkit: situation, why it matters, the steps in Roblox, and what should happen next.',
      'Изберете ја ситуацијата што најмногу личи на она со што се соочува вашето дете (или одделението) на Roblox. Овие 15 случаи го следат алатникот за родители и едукатори: ситуација, зошто е важно, чекорите во Roblox и што треба да се случи потоа.',
    ),
    children: ROBLOX_PROBLEM_IDS,
  },
  'roblox-know': {
    id: 'roblox-know',
    track: 'roblox',
    title: L('I want to know', 'Сакам да знам'),
    intro: L(
      'Pick a Roblox setting or feature to learn. These 15 guides follow the parent know-how toolkit: what the feature is, how to find and configure it, and a parent tip.',
      'Изберете поставка или функција на Roblox за да научите. Овие 15 водичи го следат алатникот за родители: што е функцијата, како да ја најдете и поставите, и совет за родител.',
    ),
    children: ROBLOX_KNOW_IDS,
  },

  minecraft: {
    id: 'minecraft',
    track: 'minecraft',
    title: L('Minecraft', 'Minecraft'),
    intro: L(
      'Minecraft is a sandbox video game where players explore a virtual world made of blocks, gather resources, craft tools, build structures, and survive against environmental challenges and hostile creatures. It offers different game modes, including Creative and Survival, as well as multiplayer servers where players can collaborate, communicate, and interact with others.',
      'Minecraft е видеоигра во песочник каде играчите истражуваат виртуелен свет направен од коцки, собираат ресурси, изработуваат алатки, градат градби и преживуваат против предизвици од околината и непријателски суштества. Нуди различни режими на игра, вклучувајќи Creative и Survival, како и мултиплеер сервери каде играчите можат да соработуваат, да комуницираат и да се дружат.',
    ),
    facts: [
      {
        kind: 'genre',
        label: L('Genre', 'Жанр'),
        chips: [
          L('Sandbox', 'Песочник'),
          L('Survival', 'Преживување'),
          L('Adventure', 'Авантура'),
          L('Creative building', 'Креативно градење'),
        ],
      },
      {
        kind: 'age',
        label: L('Recommended age', 'Препорачана возраст'),
        chips: [
          L('10+', '10+'),
          L('ESRB: Everyone 10+', 'ESRB: Everyone 10+'),
        ],
      },
      {
        kind: 'platforms',
        label: L('Available on', 'Достапно на'),
        chips: [
          L('Windows', 'Windows'),
          L('macOS', 'macOS'),
          L('Linux', 'Linux'),
          L('PlayStation', 'PlayStation'),
          L('Xbox', 'Xbox'),
          L('Nintendo Switch', 'Nintendo Switch'),
          L('Android', 'Android'),
          L('iOS', 'iOS'),
        ],
      },
    ],
    children: ['mc-problem', 'mc-know'],
  },
  'mc-problem': {
    id: 'mc-problem',
    track: 'minecraft',
    title: L('I have a problem', 'Имам проблем'),
    intro: L(
      'Pick the situation that is closest to what your child (or class) is dealing with in Minecraft. These 15 cases follow the parent and educator toolkit: situation, why it matters, the steps in Minecraft, and what should happen next.',
      'Изберете ја ситуацијата што најмногу личи на она со што се соочува вашето дете (или одделението) во Minecraft. Овие 15 случаи го следат алатникот за родители и едукатори: ситуација, зошто е важно, чекорите во Minecraft и што треба да се случи потоа.',
    ),
    children: MINECRAFT_PROBLEM_IDS,
  },
  'mc-know': {
    id: 'mc-know',
    track: 'minecraft',
    title: L('I want to know', 'Сакам да знам'),
    intro: L(
      'Pick a Minecraft setting or feature to learn. These 15 guides follow the parent know-how toolkit: what the feature is, how to find and configure it, and a parent tip.',
      'Изберете поставка или функција на Minecraft за да научите. Овие 15 водичи го следат алатникот за родители: што е функцијата, како да ја најдете и поставите, и совет за родител.',
    ),
    children: MINECRAFT_KNOW_IDS,
  },

  brawlstars: {
    id: 'brawlstars',
    track: 'brawlstars',
    title: L('Brawl Stars', 'Brawl Stars'),
    intro: L(
      'Brawl Stars is a multiplayer mobile action game in which players control unique characters, known as Brawlers, and compete in short, fast-paced battles across various game modes. The game emphasizes teamwork, strategy, and real-time competition, with features such as team play, player clubs, in-game chat, and interactions with other players.',
      'Brawl Stars е мултиплеер мобилна акциска игра во која играчите управуваат со уникатни ликови, познати како Brawlers, и се натпреваруваат во кратки, брзи битки низ различни режими. Играта става акцент на тимска работа, стратегија и натпревар во реално време, со функции како тимска игра, клубови, чет во игра и интеракција со други играчи.',
    ),
    facts: [
      {
        kind: 'genre',
        label: L('Genre', 'Жанр'),
        chips: [
          L('Multiplayer action', 'Мултиплеер акција'),
          L('Team-based combat', 'Тимска борба'),
          L('Competitive arena', 'Натпреварувачка арена'),
        ],
      },
      {
        kind: 'age',
        label: L('Recommended age', 'Препорачана возраст'),
        chips: [
          L('7+ PEGI', '7+ PEGI'),
          L('Parental guidance', 'Родителско водство'),
          L('Online interactions', 'Онлајн интеракции'),
          L('In-game purchases', 'Купувања во игра'),
        ],
        text: L(
          '7+ under the PEGI rating system; parental guidance is advisable because of online interactions and in-game purchases.',
          '7+ според системот PEGI; се препорачува родителско водство поради онлајн интеракции и купувања во игра.',
        ),
      },
      {
        kind: 'platforms',
        label: L('Available on', 'Достапно на'),
        chips: [
          L('Android', 'Android'),
          L('iOS', 'iOS'),
          L('iPhone', 'iPhone'),
          L('iPad', 'iPad'),
        ],
      },
    ],
    children: ['bs-problem', 'bs-know'],
  },
  'bs-problem': {
    id: 'bs-problem',
    track: 'brawlstars',
    title: L('I have a problem', 'Имам проблем'),
    intro: L(
      'Pick the situation that is closest to what your child (or class) is dealing with in Brawl Stars. These 15 cases follow the parent and educator toolkit: situation, why it matters, the steps in Brawl Stars, and what should happen next.',
      'Изберете ја ситуацијата што најмногу личи на она со што се соочува вашето дете (или одделението) во Brawl Stars. Овие 15 случаи го следат алатникот за родители и едукатори: ситуација, зошто е важно, чекорите во Brawl Stars и што треба да се случи потоа.',
    ),
    children: BRAWL_PROBLEM_IDS,
  },
  'bs-know': {
    id: 'bs-know',
    track: 'brawlstars',
    title: L('I want to know', 'Сакам да знам'),
    intro: L(
      'Pick a Brawl Stars setting or feature to learn. These 15 guides follow the parent know-how toolkit: what the feature is, how to find and configure it, and a parent tip.',
      'Изберете поставка или функција на Brawl Stars за да научите. Овие 15 водичи го следат алатникот за родители: што е функцијата, како да ја најдете и поставите, и совет за родител.',
    ),
    children: BRAWL_KNOW_IDS,
  },

}, ROBLOX_PROBLEM_CASES, ROBLOX_KNOW_CASES, MINECRAFT_PROBLEM_CASES, MINECRAFT_KNOW_CASES, BRAWL_PROBLEM_CASES, BRAWL_KNOW_CASES)
