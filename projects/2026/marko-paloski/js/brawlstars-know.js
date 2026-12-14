var BRAWL_KNOW_IDS = ['bs-kh-01', 'bs-kh-02', 'bs-kh-03', 'bs-kh-04', 'bs-kh-05', 'bs-kh-06', 'bs-kh-07', 'bs-kh-08', 'bs-kh-09', 'bs-kh-10', 'bs-kh-11', 'bs-kh-12', 'bs-kh-13', 'bs-kh-14', 'bs-kh-15']

var BRAWL_KNOW_CASES = {
  'bs-kh-01': {
    id: 'bs-kh-01',
    track: 'brawlstars',
    title: L('Age & Young Player Account', 'Возраст и сметка Young Player'),
    tags: [L('Age', 'Возраст'), L('Young Player', 'Young Player')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Supercell uses the age entered for an account to apply age-appropriate features. Players under 16 are treated as Young Players under Supercell\'s current system, although the applicable age threshold can vary by territory. Young Player accounts have stricter chat filters, cannot access non-Family-Friendly Clubs, and have some feature restrictions. Parents should therefore make sure the child\'s age is entered correctly rather than changing it to unlock features.', 'Supercell ја користи внесената возраст на сметката за функции соодветни на возраста. Играчи под 16 години се третираат како Young Players според тековниот систем на Supercell, иако прагот може да се разликува по територија. Сметките Young Player имаат построги чет-филтри, не можат да пристапат до клубови што не се Family-Friendly и имаат некои ограничувања. Затоа родителите треба да се осигураат дека возраста е внесена точно, а не да ја менуваат за да отклучат функции.'),
        ],
      },
      {
        h: L('Find the account information', 'Најдете ги информациите за сметката'),
        ol: [
          L('Open Brawl Stars.', 'Отворете Brawl Stars.'),
          L('Open Settings using the gear icon.', 'Отворете Settings преку иконата за запче.'),
          L('Open the Supercell ID/account area if age or account information is available there.', 'Отворете го делот Supercell ID/сметка ако таму има информации за возраст или сметка.'),
          L('Review the age information associated with the account.', 'Прегледајте ги податоците за возраст поврзани со сметката.'),
        ],
      },
      {
        h: L('Understand Young Player protections', 'Разберете ги заштитите за Young Player'),
        p: [
          L('Supercell states that Young Players have stricter chat filtering, cannot access non-Family-Friendly Clubs, and do not receive personalized offers and ads.', 'Supercell наведува дека Young Players имаат построго филтрирање на чет, не можат да пристапат до клубови што не се Family-Friendly и не добиваат персонализирани понуди и реклами.'),
        ],
      },
      {
        h: L('Keep the age accurate', 'Чувајте ја возраста точна'),
        p: [
          L('Use the child\'s real age when creating the account. Do not change the age to bypass age-related protections.', 'Користете ја вистинската возраст на детето при создавање на сметката. Не ја менувајте возраста за да ги заобиколите заштитите.'),
        ],
      },
      {
        h: L('Check the effect', 'Проверете го ефектот'),
        p: [
          L('Open the Club and social features and compare what is available on the child\'s account with the options described by Supercell.', 'Отворете ги клубските и социјалните функции и споредете што е достапно на сметката на детето со опциите што ги опишува Supercell.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Age-based features can change and may depend on the child\'s country. Supercell says the Young Player experience changes to a standard account when the account reaches 16 under its current system.', 'Функциите според возраст можат да се сменат и да зависат од земјата на детето. Supercell вели дека искуството Young Player преминува во стандардна сметка кога сметката ќе наполни 16 години според тековниот систем.'),
        ],
      },
    ],
  },
  'bs-kh-02': {
    id: 'bs-kh-02',
    track: 'brawlstars',
    title: L('Supercell ID — Save & Secure the Account', 'Supercell ID — зачувајте и обезбедете ја сметката'),
    tags: [L('Supercell ID', 'Supercell ID'), L('Account', 'Сметка')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Supercell ID connects the child\'s Brawl Stars progress to an account that can be used to recover and access the game on supported devices. It uses email verification codes rather than a traditional password. For a child, Supercell recommends using a trusted adult\'s email when creating the Supercell ID. This gives the parent greater control over the account\'s recovery email and access.', 'Supercell ID го поврзува напредокот на детето во Brawl Stars со сметка што може да се користи за враќање и пристап на поддржани уреди. Користи кодови за потврда по е-пошта наместо традиционална лозинка. За дете, Supercell препорачува е-пошта на доверлив возрасен при создавање на Supercell ID. Тоа му дава на родителот поголема контрола над е-поштата за враќање и пристапот.'),
        ],
      },
      {
        h: L('Open Supercell ID', 'Отворете Supercell ID'),
        ol: [
          L('Open Brawl Stars.', 'Отворете Brawl Stars.'),
          L('Tap Settings.', 'Допрете Settings.'),
          L('Tap Supercell ID.', 'Допрете Supercell ID.'),
          L('If it is not connected, choose Create/Connect Supercell ID.', 'Ако не е поврзано, изберете Create/Connect Supercell ID.'),
        ],
      },
      {
        h: L('Enter the email', 'Внесете ја е-поштата'),
        p: [
          L('Use an email address controlled by the trusted adult when creating a Young Player account\'s Supercell ID.', 'Користете е-пошта што ја контролира доверливиот возрасен кога создавате Supercell ID за сметка Young Player.'),
        ],
      },
      {
        h: L('Verify the email', 'Потврдете ја е-поштата'),
        p: [
          L('Supercell sends a verification code to the email address. Enter the code in the game.', 'Supercell испраќа код за потврда на е-поштата. Внесете го кодот во играта.'),
        ],
      },
      {
        h: L('Choose the Player ID', 'Изберете Player ID'),
        p: [
          L('Create a Player ID that does not reveal the child\'s real name or other personal information.', 'Направете Player ID што не го открива вистинското име на детето или други лични податоци.'),
        ],
      },
      {
        h: L('Check the connection', 'Проверете го поврзувањето'),
        p: [
          L('Return to the Supercell ID section and confirm that the account is connected.', 'Вратете се на делот Supercell ID и потврдете дека сметката е поврзана.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell states that Supercell ID uses verification codes rather than passwords. Never share a verification code with another person.', 'Supercell наведува дека Supercell ID користи кодови за потврда наместо лозинки. Никогаш не споделувајте код за потврда со друго лице.'),
        ],
      },
    ],
  },
  'bs-kh-03': {
    id: 'bs-kh-03',
    track: 'brawlstars',
    title: L('Supercell ID Family', 'Supercell ID Family'),
    tags: [L('Family', 'Семејство'), L('Young Player', 'Young Player')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Supercell ID Family is designed to let a trusted adult manage multiple Young Player accounts from one place. Supercell says a trusted adult can manage up to eight Young Player Accounts in a Supercell ID Family. The feature is currently described by Supercell as being in a testing/rollout phase, so it may not be available to every family yet. It is particularly useful when a parent has several children using Supercell games.', 'Supercell ID Family е наменета доверлив возрасен да управува со повеќе сметки Young Player од едно место. Supercell вели дека возрасен може да управува до осум сметки Young Player во едно семејство. Функцијата моментално е опишана како во фаза на тестирање/воведување, па може да не е достапна за секое семејство. Особено е корисна кога родител има повеќе деца што играат игри на Supercell.'),
        ],
      },
      {
        h: L('Start from a Young Player account', 'Почнете од сметка Young Player'),
        ol: [
          L('Open Brawl Stars and go to Settings → Supercell ID.', 'Отворете Brawl Stars и одете во Settings → Supercell ID.'),
          L('Connect the Young Player account to Supercell ID using a trusted adult\'s email.', 'Поврзете ја сметката Young Player со Supercell ID користејќи е-пошта на доверлив возрасен.'),
        ],
      },
      {
        h: L('Become the Family Manager', 'Станете Family Manager'),
        p: [
          L('If the email is not already associated with a Supercell ID Family, Supercell says a new Family can be created automatically and the trusted adult becomes the Family Manager.', 'Ако е-поштата уште не е поврзана со Supercell ID Family, Supercell вели дека ново семејство може да се создаде автоматски и доверливиот возрасен станува Family Manager.'),
        ],
      },
      {
        h: L('Approve another child account', 'Одобрете друга детска сметка'),
        p: [
          L('For an additional account joining an existing Family, the Family Manager receives a notification and uses a verification code to approve the request.', 'За дополнителна сметка што се приклучува на постојно семејство, Family Manager добива известување и користи код за потврда за да го одобри барањето.'),
        ],
      },
      {
        h: L('Review the family', 'Прегледајте го семејството'),
        p: [
          L('Use the Supercell ID family/account interface to see which Young Player accounts are connected.', 'Користете го интерфејсот за семејство/сметка на Supercell ID за да видите кои сметки Young Player се поврзани.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell says Supercell ID Family is still being rolled out and may not yet be available to all players/countries.', 'Supercell вели дека Supercell ID Family сè уште се воведува и може да не е достапна за сите играчи/земји.'),
        ],
      },
    ],
  },
  'bs-kh-04': {
    id: 'bs-kh-04',
    track: 'brawlstars',
    title: L('Account Protection', 'Заштита на сметка'),
    tags: [L('Security', 'Безбедност'), L('Supercell ID', 'Supercell ID')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Account Protection adds an additional layer of security to a Supercell ID account. It can provide SMS verification and recovery codes if the player loses access to the Supercell ID email. The feature is especially relevant to account security, but Supercell currently states that Young Player accounts cannot enable Account Protection. Parents should still know where the setting is and understand why it may not appear on a child\'s account.', 'Account Protection додава дополнителен слој безбедност на Supercell ID сметка. Може да даде SMS потврда и кодови за враќање ако играчот ја изгуби е-поштата на Supercell ID. Функцијата е важна за безбедност, но Supercell моментално наведува дека сметките Young Player не можат да ја вклучат. Родителите сепак треба да знаат каде е поставката и зошто може да не се појавува на детска сметка.'),
        ],
      },
      {
        h: L('Find Account Protection', 'Најдете Account Protection'),
        ol: [
          L('Open Brawl Stars.', 'Отворете Brawl Stars.'),
          L('Go to Settings.', 'Одете во Settings.'),
          L('Choose Supercell ID.', 'Изберете Supercell ID.'),
          L('Tap the Settings cogwheel.', 'Допрете го запчето Settings.'),
          L('Under Account Protection, look for Activate.', 'Под Account Protection побарајте Activate.'),
        ],
      },
      {
        h: L('If it is available', 'Ако е достапна'),
        p: [
          L('Follow the on-screen instructions to add the required phone number and activate protection.', 'Следете ги упатствата на екранот за да го додадете потребниот телефонски број и да ја активирате заштитата.'),
        ],
      },
      {
        h: L('Store recovery codes safely', 'Чувајте ги кодовите за враќање безбедно'),
        p: [
          L('Activation generates Recovery Codes. Store them somewhere secure and do not share them with other players.', 'Активацијата генерира Recovery Codes. Чувајте ги на безбедно место и не ги споделувајте со други играчи.'),
        ],
      },
      {
        h: L('If the option is missing', 'Ако опцијата недостасува'),
        p: [
          L('Check whether the account is a Young Player account. Supercell states that Account Protection is only available to standard accounts.', 'Проверете дали сметката е Young Player. Supercell наведува дека Account Protection е достапна само за стандардни сметки.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Never share verification or recovery codes with anyone except Supercell Support during a support conversation you initiated.', 'Никогаш не споделувајте кодови за потврда или враќање со никого освен со Supercell Support во разговор за поддршка што вие сте го започнале.'),
        ],
      },
    ],
  },
  'bs-kh-05': {
    id: 'bs-kh-05',
    track: 'brawlstars',
    title: L('Friend Requests & Friend List', 'Барања за пријателство и листа пријатели'),
    tags: [L('Friends', 'Пријатели'), L('Social', 'Социјално')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars has social features that let players add friends, team up, and interact through the game. Supercell\'s parent guidance recommends using social settings to manage friend requests and limiting who can contact the child where the relevant controls are available. Parents should understand how the child receives friend requests and review who is on the child\'s friend list.', 'Brawl Stars има социјални функции што им овозможуваат на играчите да додаваат пријатели, да играат во тим и да комуницираат. Упатството на Supercell за родители препорачува користење социјални поставки за барања за пријателство и ограничување кој може да го контактира детето каде што има контроли. Родителите треба да разберат како детето ги прима барањата и да прегледаат кој е на листата пријатели.'),
        ],
      },
      {
        h: L('Open the social/friends area', 'Отворете го делот за пријатели/социјално'),
        ol: [
          L('From the Brawl Stars main screen, open the Friends/Social area or the current equivalent icon.', 'Од главниот екран на Brawl Stars отворете го делот Friends/Social или тековната еквивалентна икона.'),
          L('Review the child\'s current friends and pending requests.', 'Прегледајте ги тековните пријатели и барања што чекаат.'),
        ],
      },
      {
        h: L('Review requests', 'Прегледајте ги барањата'),
        p: [
          L('Look at incoming requests and discuss whether the child recognizes the player.', 'Погледнете ги дојдовните барања и разговарајте дали детето го препознава играчот.'),
        ],
      },
      {
        h: L('Manage the list', 'Управувајте со листата'),
        p: [
          L('Use the available profile/social options to remove or manage a connection when appropriate.', 'Користете ги достапните опции за профил/социјално за да отстраните или управувате со врска кога е соодветно.'),
        ],
      },
      {
        h: L('Review social settings', 'Прегледајте ги социјалните поставки'),
        p: [
          L('Open Settings and look for social/privacy options related to friend requests or who can contact the player. The exact options may vary by account/version.', 'Отворете Settings и побарајте социјални/приватносни опции за барања за пријателство или кој може да го контактира играчот. Точните опции можат да се разликуваат по сметка/верзија.'),
        ],
      },
      {
        h: L('Use trusted connections', 'Користете доверливи врски'),
        p: [
          L('Encourage the child to accept requests only from people they recognize and want to play with.', 'Охрабрете го детето да прифаќа барања само од луѓе што ги препознава и сака да игра со нив.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell\'s current parent and teen guidance identifies social settings and friend-request management as part of safer gameplay.', 'Тековното упатство на Supercell за родители и тинејџери ги наведува социјалните поставки и управувањето со барања за пријателство како дел од побезбедна игра.'),
        ],
      },
    ],
  },
  'bs-kh-06': {
    id: 'bs-kh-06',
    track: 'brawlstars',
    title: L('Club Types & Joining a Club', 'Типови клубови и приклучување'),
    tags: [L('Clubs', 'Клубови'), L('Family-Friendly', 'Family-Friendly')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Clubs are one of Brawl Stars\' main social spaces. Players can join Clubs to play together and use Club communication. Supercell currently provides three Club types: Open, Invite Only, and Closed, plus a Family-Friendly designation. Family-Friendly Clubs use stronger chat filtering and are designed to allow younger players to participate more safely.', 'Клубовите се еден од главните социјални простори во Brawl Stars. Играчите можат да се приклучат за да играат заедно и да користат клубска комуникација. Supercell моментално нуди три типа: Open, Invite Only и Closed, плус ознака Family-Friendly. Family-Friendly клубовите користат посилно филтрирање на чет и се наменети помладите играчи да учествуваат побезбедно.'),
        ],
      },
      {
        h: L('Open the Club section', 'Отворете го делот Club'),
        ol: [
          L('From the Brawl Stars main screen, tap Club.', 'Од главниот екран на Brawl Stars допрете Club.'),
        ],
      },
      {
        h: L('Create or search', 'Создајте или пребарајте'),
        p: [
          L('If the account is eligible to create a Club, choose Create Club; otherwise search the available Clubs to join.', 'Ако сметката може да создаде клуб, изберете Create Club; инаку пребарајте достапни клубови за приклучување.'),
        ],
      },
      {
        h: L('Understand the Club types', 'Разберете ги типовите клубови'),
        p: [
          L('Open: any player can join. Invite Only: players request entry. Closed: players can only join if invited.', 'Open: секој играч може да се приклучи. Invite Only: играчите бараат влез. Closed: играчите можат да се приклучат само ако се поканети.'),
        ],
      },
      {
        h: L('Check Family-Friendly', 'Проверете Family-Friendly'),
        p: [
          L('A Club can be marked Family-Friendly when it is created. Supercell states that this applies stronger chat filtering for younger players.', 'Клуб може да се означи како Family-Friendly при создавање. Supercell наведува дека тоа применува посилно филтрирање на чет за помлади играчи.'),
        ],
      },
      {
        h: L('Check the trophy requirement', 'Проверете го барањето за трофеи'),
        p: [
          L('A Club can also have a minimum Trophy requirement. Review it before joining.', 'Клуб може да има и минимално барање за трофеи. Прегледајте го пред да се приклучите.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell states that once a Club is created as Family-Friendly, that status cannot be reversed.', 'Supercell наведува дека откако клубот е создаден како Family-Friendly, тој статус не може да се врати.'),
        ],
      },
    ],
  },
  'bs-kh-07': {
    id: 'bs-kh-07',
    track: 'brawlstars',
    title: L('Family-Friendly Clubs & Chat Filter', 'Family-Friendly клубови и филтер на чет'),
    tags: [L('Family-Friendly', 'Family-Friendly'), L('Chat filter', 'Филтер на чет')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Family-Friendly Clubs are specifically designed to provide a more protected social environment for younger players. Supercell says these Clubs use stronger chat filtering, including protections against content that may reveal personal information or redirect younger players elsewhere online. Young Players can only view, join, or be invited to Family-Friendly Clubs under the current Supercell system.', 'Family-Friendly клубовите се наменети да дадат позаштитена социјална средина за помлади играчи. Supercell вели дека овие клубови користат посилно филтрирање на чет, вклучувајќи заштита од содржина што може да открие лични податоци или да ги пренасочи помладите играчи на друго место онлајн. Young Players можат само да гледаат, да се приклучат или да бидат поканети во Family-Friendly клубови според тековниот систем на Supercell.'),
        ],
      },
      {
        h: L('Find the Club', 'Најдете го клубот'),
        ol: [
          L('Tap Club on the Brawl Stars main screen.', 'Допрете Club на главниот екран на Brawl Stars.'),
          L('Search for a Club and open its information.', 'Пребарајте клуб и отворете ги неговите информации.'),
        ],
      },
      {
        h: L('Look for Family-Friendly status', 'Побарајте статус Family-Friendly'),
        p: [
          L('Review whether the Club is marked Family-Friendly before the child joins.', 'Проверете дали клубот е означен како Family-Friendly пред детето да се приклучи.'),
        ],
      },
      {
        h: L('Understand the filter', 'Разберете го филтерот'),
        p: [
          L('Supercell says Family-Friendly Clubs use a stricter language filter than standard Clubs.', 'Supercell вели дека Family-Friendly клубовите користат построг јазичен филтер од стандардните клубови.'),
        ],
      },
      {
        h: L('If creating a Club', 'Ако создавате клуб'),
        p: [
          L('When creating the Club, choose the Family-Friendly option if appropriate. Supercell states this choice is permanent.', 'При создавање на клубот, изберете ја опцијата Family-Friendly ако е соодветно. Supercell наведува дека овој избор е траен.'),
        ],
      },
      {
        h: L('Use the safer option for younger players', 'Користете ја побезбедната опција за помлади играчи'),
        p: [
          L('For a Young Player, use Family-Friendly Clubs because Supercell restricts Young Players to these Clubs.', 'За Young Player користете Family-Friendly клубови бидејќи Supercell ги ограничува Young Players само на овие клубови.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell says the stronger filter is intended to reduce vulgar language and the sharing of personal information.', 'Supercell вели дека посилниот филтер е наменет да го намали вулгарниот јазик и споделувањето лични податоци.'),
        ],
      },
    ],
  },
  'bs-kh-08': {
    id: 'bs-kh-08',
    track: 'brawlstars',
    title: L('Chat & the Word Filter', 'Чет и филтерот на зборови'),
    tags: [L('Chat', 'Чет'), L('Word filter', 'Филтер на зборови')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars uses Supercell\'s word-filtering system to detect and restrict certain disruptive, harmful, or dangerous language. The filter can consider language, topics, risk, misspellings, and the context of previous messages. The filter is not perfect, so parents should understand that it is a safety layer rather than a guarantee that every inappropriate message will be blocked.', 'Brawl Stars го користи системот на Supercell за филтрирање зборови за да открие и ограничи одреден вознемирувачки, штетен или опасен јазик. Филтерот може да земе предвид јазик, теми, ризик, грешки во пишување и контекст на претходни пораки. Филтерот не е совршен, па родителите треба да знаат дека тоа е слој на заштита, а не гаранција дека секоја несоодветна порака ќе биде блокирана.'),
        ],
      },
      {
        h: L('Use a real chat context', 'Користете вистински контекст на чет'),
        p: [
          L('Open a Club or other Brawl Stars social area where chat is available.', 'Отворете клуб или друг социјален дел во Brawl Stars каде што има чет.'),
        ],
      },
      {
        h: L('Observe the filter', 'Набљудувајте го филтерот'),
        p: [
          L('Messages containing certain prohibited terms may be filtered or replaced. Do not use real personal information for testing.', 'Пораки со одредени забранети изрази можат да се филтрираат или заменат. Не користете вистински лични податоци за тестирање.'),
        ],
      },
      {
        h: L('Understand age differences', 'Разберете ги разликите според возраст'),
        p: [
          L('Young Players receive stricter filtering, and Family-Friendly Clubs use stronger filters.', 'Young Players добиваат построго филтрирање, а Family-Friendly клубовите користат посилни филтри.'),
        ],
      },
      {
        h: L('Teach children what the filter does', 'Објаснете им на децата што прави филтерот'),
        p: [
          L('Explain that a message being filtered does not mean every unsafe message will automatically be caught.', 'Објаснете дека филтрирана порака не значи дека секоја небезбедна порака автоматски ќе биде фатена.'),
        ],
      },
      {
        h: L('Report when necessary', 'Пријавете кога треба'),
        p: [
          L('If inappropriate content gets through the filter, use the game\'s reporting tools rather than trying to bypass the filter.', 'Ако несоодветна содржина помине низ филтерот, користете ги алатките за пријавување наместо да се обидете да го заобиколите филтерот.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell explicitly says its word filter is not perfect and encourages players to report content that should have been filtered.', 'Supercell изрично вели дека филтерот на зборови не е совршен и ги охрабрува играчите да пријават содржина што требало да биде филтрирана.'),
        ],
      },
    ],
  },
  'bs-kh-09': {
    id: 'bs-kh-09',
    track: 'brawlstars',
    title: L('Team Up, Team Codes & Invitations', 'Team Up, тимски кодови и покани'),
    tags: [L('Team Code', 'Тимски код'), L('Invites', 'Покани')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars lets players create teams and invite people who may not already be on their friend list or in the same Club. Team Codes, QR Codes, and links can be shared to bring players into a team. Once together, teammates can use Quick Chat and send friend requests. Parents should know that this creates another route for meeting or communicating with other players.', 'Brawl Stars им овозможува на играчите да создаваат тимови и да канат луѓе што можеби не се веќе на листата пријатели или во истиот клуб. Team Codes, QR кодови и линкови можат да се споделат за да се донесат играчи во тим. Кога се заедно, соиграчите можат да користат Quick Chat и да испраќаат барања за пријателство. Родителите треба да знаат дека ова е уште една патека за запознавање или комуникација.'),
        ],
      },
      {
        h: L('Open Team Up', 'Отворете Team Up'),
        ol: [
          L('From the main screen, use Team Up next to the Brawler/player area.', 'Од главниот екран користете Team Up до делот за бролер/играч.'),
        ],
      },
      {
        h: L('Create a team', 'Создајте тим'),
        p: [
          L('Tap CREATE Team. Brawl Stars can show Team Code, QR Code, or link-sharing options.', 'Допрете CREATE Team. Brawl Stars може да покаже опции за Team Code, QR код или споделување линк.'),
        ],
      },
      {
        h: L('Understand who can join', 'Разберете кој може да се приклучи'),
        p: [
          L('A shared code, QR code, or link can allow someone who is not already a friend or Club member to join the team.', 'Споделен код, QR код или линк може да му дозволи на некој што не е веќе пријател или член на клуб да се приклучи на тимот.'),
        ],
      },
      {
        h: L('Use Quick Chat', 'Користете Quick Chat'),
        p: [
          L('Once the team is formed, players can use Quick Chat with teammates.', 'Кога тимот е формиран, играчите можат да користат Quick Chat со соиграчите.'),
        ],
      },
      {
        h: L('Leave the team', 'Напуштете го тимот'),
        p: [
          L('Teach the child how to leave a team if they are uncomfortable with another player.', 'Научете го детето како да напушти тим ако му е непријатно со друг играч.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Because Team Codes/QR Codes/links can connect players outside the existing friend list, parents should discuss not sharing codes publicly.', 'Бидејќи Team Codes/QR кодови/линкови можат да поврзат играчи надвор од постојната листа пријатели, разговарајте да не се споделуваат кодови јавно.'),
        ],
      },
    ],
  },
  'bs-kh-10': {
    id: 'bs-kh-10',
    track: 'brawlstars',
    title: L('Quick Chat & Pins', 'Quick Chat и пинови'),
    tags: [L('Pins', 'Пинови'), L('Quick Chat', 'Quick Chat')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars provides predefined communication tools such as Quick Chat and Pins. Pins are visual emotes that can be used during battles and in some chat contexts. These tools reduce the need for free-form text communication in certain situations, but they can still be used repeatedly by other players. Parents can show children how to mute Pins if they become distracting or unwanted.', 'Brawl Stars нуди однапред дефинирани алатки за комуникација како Quick Chat и пинови. Пиновите се визуелни емоции што се користат во битки и во некои чет-контексти. Овие алатки ја намалуваат потребата од слободен текст во одредени ситуации, но други играчи сè уште можат да ги користат постојано. Родителите можат да им покажат на децата како да ги занемат пиновите ако стануваат вознемирувачки.'),
        ],
      },
      {
        h: L('Use Pins in a battle', 'Користете пинови во битка'),
        ol: [
          L('Start a Brawl Stars battle.', 'Започнете битка во Brawl Stars.'),
          L('Tap the Pin button.', 'Допрете го копчето Pin.'),
          L('Choose one of the available Pins.', 'Изберете еден од достапните пинови.'),
        ],
      },
      {
        h: L('Configure Pins', 'Поставете пинови'),
        p: [
          L('Brawl Stars allows Brawler-specific Pin slots and shared player Pin slots. Review the available configuration for each Brawler.', 'Brawl Stars дозволува слотови за пинови специфични за бролер и споделени слотови на играчот. Прегледајте ја достапната конфигурација за секој бролер.'),
        ],
      },
      {
        h: L('Mute Pins', 'Занемете пинови'),
        p: [
          L('If the child does not want to see Pins during a battle, use the Pin button\'s mute option where available.', 'Ако детето не сака да гледа пинови во битка, користете ја опцијата за занемување на копчето Pin каде што е достапна.'),
        ],
      },
      {
        h: L('Edit control placement', 'Уредете го местото на контролата'),
        p: [
          L('Open Settings → Edit Controls if you want to change the location of the Pin control.', 'Отворете Settings → Edit Controls ако сакате да ја смените локацијата на контролата Pin.'),
        ],
      },
      {
        h: L('Use Quick Chat', 'Користете Quick Chat'),
        p: [
          L('In team play, use the Quick Chat control to communicate through the predefined options.', 'Во тимска игра користете ја контролата Quick Chat за комуникација преку однапред дефинираните опции.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Pins are not the same as free-form text chat. They are visual communication tools and can be muted during battles.', 'Пиновите не се исто што и слободен текстуален чет. Тие се визуелни алатки за комуникација и можат да се занемат во битки.'),
        ],
      },
    ],
  },
  'bs-kh-11': {
    id: 'bs-kh-11',
    track: 'brawlstars',
    title: L('Reporting a Player or Content', 'Пријавување играч или содржина'),
    tags: [L('Report', 'Пријавување'), L('Fair play', 'Фер игра')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars provides in-game reporting tools for disruptive players and content. Supercell says players can report items such as player profiles/names, Club names or descriptions, Club chat, and certain disruptive behavior after battles. Reporting is intended for genuine problems that violate the game\'s rules. Parents should teach children where the report option is and what types of behavior can be reported.', 'Brawl Stars нуди алатки за пријавување во игра за вознемирувачки играчи и содржина. Supercell вели дека играчите можат да пријават профили/имиња, имиња или описи на клубови, Club Chat и одредено вознемирувачко однесување после битки. Пријавувањето е за вистински проблеми што ги кршат правилата. Родителите треба да им покажат на децата каде е опцијата и какво однесување може да се пријави.'),
        ],
      },
      {
        h: L('Report after a battle', 'Пријавете после битка'),
        ol: [
          L('After a Trophy or Ranked battle, look for the Report button in the top-right area.', 'После Trophy или Ranked битка побарајте го копчето Report горе десно.'),
          L('Select the disruptive player.', 'Изберете го вознемирувачкиот играч.'),
        ],
      },
      {
        h: L('Choose the reason', 'Изберете ја причината'),
        p: [
          L('Supercell currently lists options such as Bad Random, Grief Play, and Cheating for certain post-battle reports.', 'Supercell моментално наведува опции како Bad Random, Grief Play и Cheating за одредени пријави после битка.'),
        ],
      },
      {
        h: L('Report Club content', 'Пријавете клубска содржина'),
        p: [
          L('For a Club name, description, inbox, or chat content, open the relevant item and look for Report.', 'За име, опис, inbox или чет на клуб, отворете ја релевантната ставка и побарајте Report.'),
        ],
      },
      {
        h: L('Submit only genuine reports', 'Поднесувајте само вистински пријави'),
        p: [
          L('Select the reason that accurately describes the behavior and submit the report.', 'Изберете ја причината што точно го опишува однесувањето и поднесете ја пријавата.'),
        ],
      },
      {
        h: L('Explain the tool to the child', 'Објаснете ја алатката на детето'),
        p: [
          L('Reporting sends the information to Supercell for review; it is different from simply leaving a Club or ignoring a player.', 'Пријавувањето ги испраќа информациите до Supercell на преглед; тоа е различно од само напуштање клуб или игнорирање играч.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell\'s reporting categories and interface can change. Do not submit false reports as part of a parent demonstration.', 'Категориите и интерфејсот за пријавување на Supercell можат да се сменат. Не поднесувајте лажни пријави како дел од родителска демонстрација.'),
        ],
      },
    ],
  },
  'bs-kh-12': {
    id: 'bs-kh-12',
    track: 'brawlstars',
    title: L('Leaving a Club & Unwanted Contact', 'Напуштање клуб и несакан контакт'),
    tags: [L('Clubs', 'Клубови'), L('Leave', 'Напуштање')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('A child does not have to remain in a Club or social environment that makes them uncomfortable. Supercell\'s parent guidance recommends that children leave a team or game and talk to a trusted adult if they feel uncomfortable. Players can leave a Club and join or create another one. Parents should show children this simple exit option before they need it.', 'Детето не мора да остане во клуб или социјална средина што му е непријатна. Упатството на Supercell препорачува децата да напуштат тим или игра и да разговараат со доверлив возрасен ако се чувствуваат непријатно. Играчите можат да напуштат клуб и да се приклучат или да создадат друг. Родителите треба да им ја покажат оваа едноставна излезна опција пред да им затреба.'),
        ],
      },
      {
        h: L('Open the Club', 'Отворете го клубот'),
        ol: [
          L('Tap Club on the main Brawl Stars screen.', 'Допрете Club на главниот екран на Brawl Stars.'),
          L('Open the child\'s current Club.', 'Отворете го тековниот клуб на детето.'),
        ],
      },
      {
        h: L('Leave the Club', 'Напуштете го клубот'),
        p: [
          L('Use the Club management/options area and choose the option to leave the Club.', 'Користете го делот за управување/опции на клубот и изберете ја опцијата за напуштање.'),
        ],
      },
      {
        h: L('Understand the consequences', 'Разберете ги последиците'),
        p: [
          L('After leaving, the game may take some time to update Club membership information. Some Club re-entry conditions may also apply.', 'После напуштање, играта може да треба време да ги ажурира информациите за членство. Може да важат и услови за повторно влегување.'),
        ],
      },
      {
        h: L('Choose another Club', 'Изберете друг клуб'),
        p: [
          L('The child can search for another Club and review its type and Family-Friendly status before joining.', 'Детето може да пребара друг клуб и да го прегледа типот и статусот Family-Friendly пред да се приклучи.'),
        ],
      },
      {
        h: L('Report if necessary', 'Пријавете ако треба'),
        p: [
          L('If the reason for leaving involves disruptive or inappropriate behavior, use the available report option.', 'Ако причината за напуштање вклучува вознемирувачко или несоодветно однесување, користете ја достапната опција за пријава.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Leaving is a simple first step when a child is uncomfortable. It can be followed by blocking/reporting or speaking with a trusted adult depending on the situation.', 'Напуштањето е едноставен прв чекор кога детето е непријатно. Потоа може да следи блокирање/пријавување или разговор со доверлив возрасен, зависно од ситуацијата.'),
        ],
      },
    ],
  },
  'bs-kh-13': {
    id: 'bs-kh-13',
    track: 'brawlstars',
    title: L('Username & Personal Information', 'Корисничко име и лични податоци'),
    tags: [L('Player Name', 'Име на играч'), L('Privacy', 'Приватност')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('The player\'s name is visible to other Brawl Stars players, so it should not reveal information that identifies the child in real life. Supercell restricts certain names and advises players not to use their real name, phone number, address, or other personal information. The same principle applies to chat and social interactions. Parents should review the child\'s Player Name and explain why usernames should not contain personal details.', 'Името на играчот е видливо за други играчи во Brawl Stars, па не треба да открива информации што го идентификуваат детето во реалниот живот. Supercell ограничува одредени имиња и советува да не се користи вистинско име, телефон, адреса или други лични податоци. Истиот принцип важи за чет и социјални интеракции. Родителите треба да го прегледаат Player Name на детето и да објаснат зошто корисничкото име не треба да содржи лични детали.'),
        ],
      },
      {
        h: L('Open the profile', 'Отворете го профилот'),
        ol: [
          L('Tap the child\'s profile/player name from the main screen.', 'Допрете го профилот/името на детето од главниот екран.'),
        ],
      },
      {
        h: L('Review the current name', 'Прегледајте го тековното име'),
        p: [
          L('Check whether the name reveals a real name, school, location, birth year, phone number, social-media handle, or another identifying detail.', 'Проверете дали името открива вистинско име, училиште, локација, година на раѓање, телефон, профил на социјална мрежа или друг идентификациски детаљ.'),
        ],
      },
      {
        h: L('Change the name if necessary', 'Сменете го името ако треба'),
        p: [
          L('Select the name from the profile and use the name-change option.', 'Изберете го името од профилот и користете ја опцијата за промена на име.'),
        ],
      },
      {
        h: L('Choose a non-identifying name', 'Изберете име што не идентификува'),
        p: [
          L('Create a nickname that does not reveal the child\'s real identity or contact information.', 'Направете прекар што не ја открива вистинската идентичност или контакт-податоците на детето.'),
        ],
      },
      {
        h: L('Review chat habits', 'Прегледајте ги навики во чет'),
        p: [
          L('Remind the child not to share personal information in Club chat, team communication, or other social features.', 'Потсетете го детето да не споделува лични податоци во Club Chat, тимска комуникација или други социјални функции.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell states that player names should not contain personal information and that its filters attempt to block many attempts to use real names.', 'Supercell наведува дека имињата на играчи не треба да содржат лични податоци и дека филтрите се обидуваат да блокираат многу обиди за користење вистински имиња.'),
        ],
      },
    ],
  },
  'bs-kh-14': {
    id: 'bs-kh-14',
    track: 'brawlstars',
    title: L('In-App Purchases & Device Controls', 'Купувања во апликација и контроли на уред'),
    tags: [L('Purchases', 'Купувања'), L('App store', 'Продавница')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars is free to download and play but includes optional in-app purchases. Supercell states that purchases are made through the game on the mobile device and recommends using the device\'s own purchase controls to prevent unauthorized spending. Parents should therefore configure Apple or Google purchase protections rather than looking only for a spending limit inside Brawl Stars.', 'Brawl Stars е бесплатна за преземање и играње, но вклучува изборни купувања во апликација. Supercell наведува дека купувањата се прават преку играта на мобилниот уред и препорачува контроли за купување на самиот уред за да се спречи неовластено трошење. Затоа родителите треба да ги постават заштитите на Apple или Google наместо да бараат лимит само во Brawl Stars.'),
        ],
      },
      {
        h: L('Check the game', 'Проверете ја играта'),
        p: [
          L('Open Brawl Stars and review the Shop to understand where purchases are offered. Do not make a purchase just for testing.', 'Отворете Brawl Stars и прегледајте ја продавницата за да разберете каде се нудат купувања. Не правете купување само за тест.'),
        ],
      },
      {
        h: L('Configure device controls — iPhone/iPad', 'Поставете контроли на уред — iPhone/iPad'),
        p: [
          L('Use the device\'s Screen Time / App Store purchase settings to require approval or disable in-app purchases according to the family\'s needs.', 'Користете ги поставките Screen Time / App Store за купување за да барате одобрување или да ги исклучите купувањата во апликација според потребите на семејството.'),
        ],
      },
      {
        h: L('Configure device controls — Android', 'Поставете контроли на уред — Android'),
        p: [
          L('Use Google Play and Google Family Link purchase controls to require parental approval or restrict purchases.', 'Користете ги контролите за купување на Google Play и Google Family Link за да барате родителско одобрување или да ги ограничите купувањата.'),
        ],
      },
      {
        h: L('Check payment information', 'Проверете ги податоците за плаќање'),
        p: [
          L('Make sure the child\'s device does not retain unrestricted access to the parent\'s payment method.', 'Осигурајте се дека уредот на детето нема неограничен пристап до начинот на плаќање на родителот.'),
        ],
      },
      {
        h: L('Review purchase history', 'Прегледајте ја историјата на купувања'),
        p: [
          L('Use Apple App Store or Google Play purchase history to review transactions.', 'Користете ја историјата на купувања во Apple App Store или Google Play за да ги прегледате трансакциите.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell states that in-app purchase controls are managed through the device\'s general settings and that payment processing is handled by Apple/Google.', 'Supercell наведува дека контролите за купувања во апликација се управуваат преку општите поставки на уредот и дека плаќањето го обработуваат Apple/Google.'),
        ],
      },
    ],
  },
  'bs-kh-15': {
    id: 'bs-kh-15',
    track: 'brawlstars',
    title: L('Screen Time & Device Safety Settings', 'Време пред екран и безбедносни поставки на уред'),
    tags: [L('Screen time', 'Време пред екран'), L('Device', 'Уред')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Brawl Stars does not rely on one universal in-game parental dashboard for screen-time limits. Supercell\'s parent guidance recommends using the phone/tablet\'s built-in controls or third-party parental-control tools to manage gameplay time. On iOS, Screen Time can be used for app limits; on Android, Google Family Link can be used for digital ground rules and app/game time. Parents should configure these controls on the device the child actually uses.', 'Brawl Stars не се потпира на еден универзален родителски панел во игра за лимити на време. Упатството на Supercell препорачува вградени контроли на телефонот/таблетот или други алатки за родителска контрола. На iOS, Screen Time служи за лимити на апликации; на Android, Google Family Link служи за дигитални правила и време за апликации/игри. Поставете ги овие контроли на уредот што детето навистина го користи.'),
        ],
      },
      {
        h: L('iPhone/iPad', 'iPhone/iPad'),
        ol: [
          L('Open Settings.', 'Отворете Settings.'),
          L('Open Screen Time.', 'Отворете Screen Time.'),
          L('Select the child\'s device/account as applicable.', 'Изберете го уредот/сметката на детето каде што важи.'),
          L('Use App Limits to set a limit for Brawl Stars or the relevant game category.', 'Користете App Limits за да поставите лимит за Brawl Stars или релевантната категорија.'),
        ],
      },
      {
        h: L('Android', 'Android'),
        ol: [
          L('Open Google Family Link.', 'Отворете Google Family Link.'),
          L('Select the child.', 'Изберете го детето.'),
          L('Open app/activity or screen-time controls.', 'Отворете ги контролите за апликации/активност или време пред екран.'),
          L('Find Brawl Stars and configure the available daily limit.', 'Најдете Brawl Stars и поставете го достапниот дневен лимит.'),
        ],
      },
      {
        h: L('Review purchase controls', 'Прегледајте ги контролите за купување'),
        p: [
          L('While in the device\'s parental controls, also review in-app purchase permissions.', 'Додека сте во родителските контроли на уредот, прегледајте ги и дозволите за купувања во апликација.'),
        ],
      },
      {
        h: L('Check the actual device', 'Проверете го вистинскиот уред'),
        p: [
          L('Make sure the limit is applied to the device the child uses most often and repeat it on additional devices if necessary.', 'Осигурајте се дека лимитот е применет на уредот што детето најчесто го користи и повторете го на дополнителни уреди ако треба.'),
        ],
      },
      {
        h: L('Combine with family rules', 'Комбинирајте со семејни правила'),
        p: [
          L('Use the technical limit together with agreed gaming times and breaks.', 'Користете го техничкиот лимит заедно со договорени времиња за игра и паузи.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Supercell specifically recommends device-based settings for screen-time management and points parents to Apple Screen Time and Google Family Link.', 'Supercell конкретно препорачува поставки на уред за управување со време пред екран и ги упатува родителите кон Apple Screen Time и Google Family Link.'),
        ],
      },
    ],
  }
}
