var MINECRAFT_KNOW_IDS = ['mc-kh-01', 'mc-kh-02', 'mc-kh-03', 'mc-kh-04', 'mc-kh-05', 'mc-kh-06', 'mc-kh-07', 'mc-kh-08', 'mc-kh-09', 'mc-kh-10', 'mc-kh-11', 'mc-kh-12', 'mc-kh-13', 'mc-kh-14', 'mc-kh-15']

var MINECRAFT_KNOW_CASES = {
  'mc-kh-01': {
    id: 'mc-kh-01',
    track: 'minecraft',
    title: L('Microsoft Account & Child Account', 'Microsoft сметка и детска сметка'),
    tags: [L('Microsoft account', 'Microsoft сметка'), L('Family', 'Семејство')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft\'s online safety controls are closely connected to the Microsoft/Xbox account used to play the game. For a child, the account can be part of a Microsoft Family group so an adult can manage important permissions. This is the starting point for most Minecraft parental controls, especially for multiplayer and communication. A parent should first confirm that the child is using the correct Microsoft account and that it is linked to the parent\'s family group.', 'Онлајн безбедносните контроли на Minecraft се тесно поврзани со Microsoft/Xbox сметката со која се игра. За дете, сметката може да биде дел од Microsoft Family група за возрасен да управува со важни дозволи. Ова е почетната точка за повеќето родителски контроли во Minecraft, особено за мултиплеер и комуникација. Родителот прво треба да потврди дека детето ја користи точната Microsoft сметка и дека е поврзана со семејната група.'),
        ],
      },
      {
        h: L('Where to start', 'Каде да почнете'),
        ol: [
          L('Go to the Microsoft Family website or open Microsoft Family Safety.', 'Одете на веб-страницата Microsoft Family или отворете Microsoft Family Safety.'),
          L('Sign in with the parent\'s Microsoft account.', 'Најавете се со Microsoft сметката на родителот.'),
          L('Check the family group and find the child\'s account.', 'Проверете ја семејната група и најдете ја сметката на детето.'),
          L('Confirm that the child is using this account when signing in to Minecraft.', 'Потврдете дека детето ја користи оваа сметка кога се најавува во Minecraft.'),
        ],
      },
      {
        h: L('If the child is not in the family group', 'Ако детето не е во семејната група'),
        p: [
          L('Use the Microsoft Family setup process to add the child\'s Microsoft account. Microsoft states that child accounts are managed by an adult/organizer.', 'Користете го процесот за поставување на Microsoft Family за да ја додадете Microsoft сметката на детето. Microsoft наведува дека детските сметки ги управува возрасен/организатор.'),
        ],
      },
      {
        h: L('Check the Minecraft account', 'Проверете ја Minecraft сметката'),
        p: [
          L('Open Minecraft and confirm the signed-in Microsoft/Xbox gamertag matches the child account being managed.', 'Отворете Minecraft и потврдете дека најавениот Microsoft/Xbox gamertag се совпаѓа со детската сметка што ја управувате.'),
        ],
      },
      {
        h: L('Why this matters', 'Зошто е ова важно'),
        p: [
          L('The Minecraft parental controls are not all located inside the game. Many important controls are managed through Microsoft/Xbox account settings.', 'Родителските контроли за Minecraft не се сите во самата игра. Многу важни контроли се управуваат преку поставките на Microsoft/Xbox сметката.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Always make sure you are changing settings for the same Microsoft account that the child actually uses in Minecraft.', 'Секогаш проверувајте дека ги менувате поставките за истата Microsoft сметка што детето навистина ја користи во Minecraft.'),
        ],
      },
    ],
  },
  'mc-kh-02': {
    id: 'mc-kh-02',
    track: 'minecraft',
    title: L('Enable or Disable Multiplayer', 'Вклучување или исклучување на мултиплеер'),
    tags: [L('Multiplayer', 'Мултиплеер'), L('Online Safety', 'Онлајн безбедност')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Multiplayer determines whether the child can join online Minecraft games with other players. This includes multiplayer experiences such as other players\' worlds, Realms, and servers, depending on the edition and account settings. Minecraft\'s official parent guidance states that multiplayer is disabled by default on child accounts. Parents can change the permission through Microsoft/Xbox privacy and online-safety settings.', 'Мултиплеер одредува дали детето може да се приклучи на онлајн Minecraft игри со други играчи. Тоа вклучува светови на други играчи, Realms и сервери, зависно од изданието и поставките на сметката. Официјалното упатство за родители вели дека мултиплеер е исклучен по подразбирање на детски сметки. Родителите можат да ја сменат дозволата преку Microsoft/Xbox поставките за приватност и онлајн безбедност.'),
        ],
      },
      {
        h: L('Open the correct account controls', 'Отворете ги точните контроли на сметката'),
        ol: [
          L('Close/sign out of Minecraft.', 'Затворете/одјавете се од Minecraft.'),
          L('Sign in to the parent\'s Microsoft/Xbox account.', 'Најавете се на Microsoft/Xbox сметката на родителот.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Privacy / Xbox and Windows 10 devices Online Safety settings.', 'Отворете Privacy / Xbox and Windows 10 devices Online Safety поставки.'),
        ],
      },
      {
        h: L('Find the multiplayer permission', 'Најдете ја дозволата за мултиплеер'),
        p: [
          L('Look for the setting labelled \'You can join multiplayer games\' or the current equivalent.', 'Побарајте ја поставката „You can join multiplayer games“ или тековниот еквивалент.'),
        ],
      },
      {
        h: L('Choose Allow or Block', 'Изберете Allow или Block'),
        p: [
          L('Select Allow when the child is permitted to join multiplayer, or Block when multiplayer should be disabled.', 'Изберете Allow кога детето смее да се приклучи на мултиплеер, или Block кога мултиплеер треба да биде исклучен.'),
        ],
      },
      {
        h: L('Save and test', 'Зачувајте и тестирајте'),
        p: [
          L('Submit/save the change, wait for the settings to update, then restart Minecraft and check the Multiplayer option on the child\'s account.', 'Поднесете/зачувајте ја промената, почекајте поставките да се ажурираат, па рестартирајте Minecraft и проверете ја опцијата Multiplayer на сметката на детето.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Multiplayer settings can be different between editions and platforms. If the child cannot join multiplayer, check this permission first.', 'Поставките за мултиплеер можат да се разликуваат меѓу изданија и платформи. Ако детето не може да се приклучи на мултиплеер, прво проверете ја оваа дозвола.'),
        ],
      },
    ],
  },
  'mc-kh-03': {
    id: 'mc-kh-03',
    track: 'minecraft',
    title: L('Cross-Platform / Cross-Network Play', 'Игра меѓу платформи / мрежи'),
    tags: [L('Bedrock', 'Bedrock'), L('Cross-play', 'Крос-плеј')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Bedrock Edition supports cross-platform multiplayer, meaning players on supported platforms can play together. Parents can control whether a child is allowed to play with people on other gaming networks. This is separate from simply allowing multiplayer. Understanding the distinction helps parents decide whether the child can play only within a particular platform environment or also with players on other platforms.', 'Bedrock Edition поддржува мултиплеер меѓу платформи, што значи дека играчи на поддржани платформи можат да играат заедно. Родителите можат да контролираат дали детето смее да игра со луѓе на други мрежи. Ова е одделно од само дозволување мултиплеер. Разликата помага да одлучите дали детето игра само во една платформа или и со играчи на други платформи.'),
        ],
      },
      {
        h: L('Open Online Safety', 'Отворете Online Safety'),
        ol: [
          L('Sign in to the parent\'s Microsoft/Xbox account.', 'Најавете се на Microsoft/Xbox сметката на родителот.'),
          L('Select the child account.', 'Изберете ја детската сметка.'),
          L('Open Privacy / Xbox and Windows 10 devices Online Safety.', 'Отворете Privacy / Xbox and Windows 10 devices Online Safety.'),
        ],
      },
      {
        h: L('Find cross-network play', 'Најдете игра меѓу мрежи'),
        p: [
          L('Look for \'You can join cross-network play\' or the current equivalent.', 'Побарајте „You can join cross-network play“ или тековниот еквивалент.'),
        ],
      },
      {
        h: L('Choose the setting', 'Изберете ја поставката'),
        p: [
          L('Select Allow or Block according to the level of cross-platform access you want for the child.', 'Изберете Allow или Block според нивото на пристап меѓу платформи што го сакате за детето.'),
        ],
      },
      {
        h: L('Check the result', 'Проверете го резултатот'),
        p: [
          L('Use a Bedrock multiplayer session with another supported platform, where available, to confirm the setting behaves as expected.', 'Користете Bedrock мултиплеер сесија со друга поддржана платформа, каде што е достапно, за да потврдите дека поставката се однесува како што очекувате.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Cross-network play is primarily relevant to Bedrock Edition. Java Edition uses a different multiplayer ecosystem and does not cross-play with Bedrock.', 'Играта меѓу мрежи е главно релевантна за Bedrock Edition. Java Edition користи друг мултиплеер екосистем и не игра заедно со Bedrock.'),
        ],
      },
    ],
  },
  'mc-kh-04': {
    id: 'mc-kh-04',
    track: 'minecraft',
    title: L('Friends & Adding Other Players', 'Пријатели и додавање други играчи'),
    tags: [L('Friends', 'Пријатели'), L('Xbox', 'Xbox')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft uses Microsoft/Xbox social features for finding and connecting with other players. Parents can control whether a child can add friends and, depending on the current account interface, manage related friend-discovery permissions. This is useful for parents who want the child to play online but want more control over who can become part of the child\'s network.', 'Minecraft користи Microsoft/Xbox социјални функции за наоѓање и поврзување со други играчи. Родителите можат да контролираат дали детето може да додава пријатели и, зависно од тековниот интерфејс, да управуваат со поврзани дозволи за откривање пријатели. Тоа е корисно кога сакате детето да игра онлајн, но сакате повеќе контрола над тоа кој влегува во неговата мрежа.'),
        ],
      },
      {
        h: L('Open the child\'s Online Safety settings', 'Отворете ги Online Safety поставките на детето'),
        ol: [
          L('Sign in to the parent account.', 'Најавете се на родителската сметка.'),
          L('Select the child.', 'Изберете го детето.'),
          L('Open Xbox and Windows 10 devices Online Safety.', 'Отворете Xbox and Windows 10 devices Online Safety.'),
        ],
      },
      {
        h: L('Find the friends permission', 'Најдете ја дозволата за пријатели'),
        p: [
          L('Look for \'You can add friends on Xbox Live\' or the current equivalent wording.', 'Побарајте „You can add friends on Xbox Live“ или тековната еквивалентна формулација.'),
        ],
      },
      {
        h: L('Allow or block', 'Дозволете или блокирајте'),
        p: [
          L('Choose Allow if the child can add other players, or Block if friend additions should be restricted.', 'Изберете Allow ако детето може да додава други играчи, или Block ако додавањето пријатели треба да се ограничи.'),
        ],
      },
      {
        h: L('Review friend requests', 'Прегледајте барања за пријателство'),
        p: [
          L('Use the child\'s Xbox/Microsoft social interface to review the current friends and requests where available.', 'Користете го Xbox/Microsoft социјалниот интерфејс на детето за да ги прегледате тековните пријатели и барања каде што е достапно.'),
        ],
      },
      {
        h: L('Check the child account', 'Проверете ја детската сметка'),
        p: [
          L('Confirm that the Minecraft Friends interface behaves consistently with the permission you selected.', 'Потврдете дека интерфејсот Friends во Minecraft се однесува согласно со дозволата што ја избравте.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should explain that accepting a friend request does not necessarily mean the person is known or trusted in real life.', 'Родителите треба да објаснат дека прифаќањето барање за пријателство не значи дека лицето е познато или доверливо во реалниот живот.'),
        ],
      },
    ],
  },
  'mc-kh-05': {
    id: 'mc-kh-05',
    track: 'minecraft',
    title: L('Who Can Communicate with the Child', 'Кој може да комуницира со детето'),
    tags: [L('Communication', 'Комуникација'), L('Privacy', 'Приватност')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft communication is controlled through Microsoft/Xbox privacy settings rather than only through a Minecraft menu. Parents can choose whether other players can communicate with the child using voice, text, or invitations. Depending on the current interface, options can include Everyone, Friends, or Block. This setting is particularly important when a child plays on multiplayer servers, Realms, or other online worlds.', 'Комуникацијата во Minecraft се контролира преку Microsoft/Xbox поставки за приватност, а не само преку мени во играта. Родителите можат да изберат дали други играчи можат да комуницираат со детето преку глас, текст или покани. Зависно од тековниот интерфејс, опциите можат да вклучуваат Everyone, Friends или Block. Оваа поставка е особено важна кога детето игра на сервери, Realms или други онлајн светови.'),
        ],
      },
      {
        h: L('Open Privacy settings', 'Отворете ги поставките Privacy'),
        ol: [
          L('Sign in to the parent\'s Microsoft/Xbox account.', 'Најавете се на Microsoft/Xbox сметката на родителот.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Privacy settings.', 'Отворете ги поставките Privacy.'),
        ],
      },
      {
        h: L('Find communication', 'Најдете ја комуникацијата'),
        p: [
          L('Look for \'Others can communicate with voice, text, or invites\' or the current equivalent online-communication setting.', 'Побарајте „Others can communicate with voice, text, or invites“ или тековната еквивалентна поставка за онлајн комуникација.'),
        ],
      },
      {
        h: L('Review the choices', 'Прегледајте ги изборите'),
        p: [
          L('Read the available choices, such as Everyone, Friends, or Block.', 'Прочитајте ги достапните избори, како Everyone, Friends или Block.'),
        ],
      },
      {
        h: L('Choose a setting', 'Изберете поставка'),
        p: [
          L('Select the option that matches your family\'s rules. Friends can reduce communication from unknown players while still allowing communication with approved connections.', 'Изберете ја опцијата што одговара на правилата на семејството. Friends може да ја намали комуникацијата од непознати играчи, а сепак да дозволи комуникација со одобрени врски.'),
        ],
      },
      {
        h: L('Save and check', 'Зачувајте и проверете'),
        p: [
          L('Submit/save the change and restart Minecraft if necessary. Test communication with a controlled second account.', 'Поднесете/зачувајте ја промената и рестартирајте Minecraft ако треба. Тестирајте ја комуникацијата со контролирана втора сметка.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Communication restrictions can affect invitations and other social features as well as chat, so read the description shown by Microsoft before saving.', 'Ограничувањата на комуникација можат да влијаат на покани и други социјални функции, не само на четот, па прочитајте го описот што го покажува Microsoft пред да зачувате.'),
        ],
      },
    ],
  },
  'mc-kh-06': {
    id: 'mc-kh-06',
    track: 'minecraft',
    title: L('Chat & Player Reporting — Java Edition', 'Чет и пријавување играчи — Java издание'),
    tags: [L('Java', 'Java'), L('Reporting', 'Пријавување')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft Java Edition includes a Player Reporting tool for multiplayer servers. It allows a player to report inappropriate chat messages or dangerous behavior to Minecraft moderators. A player can also hide another player\'s messages without reporting them. Parents should show children where the tool is and explain that reporting should be used for genuine rule-breaking or harmful behavior.', 'Minecraft Java Edition вклучува алатка Player Reporting за мултиплеер сервери. Играч може да пријави несоодветни чет-пораки или опасно однесување кај модераторите на Minecraft. Играч може и да ги скрие пораките на друг играч без да го пријави. Родителите треба да им покажат на децата каде е алатката и да објаснат дека пријавувањето е за вистинско кршење правила или штетно однесување.'),
        ],
      },
      {
        h: L('Open Player Reporting', 'Отворете Player Reporting'),
        ol: [
          L('Join a multiplayer Java Edition server.', 'Приклучете се на мултиплеер сервер на Java Edition.'),
          L('Open the pause menu.', 'Отворете го менито за пауза.'),
          L('Select Player Reporting.', 'Изберете Player Reporting.'),
        ],
      },
      {
        h: L('Choose a player', 'Изберете играч'),
        p: [
          L('The reporting screen shows players on the server. Select the player whose message or behavior needs attention.', 'Екранот за пријавување ги покажува играчите на серверот. Изберете го играчот чија порака или однесување бара внимание.'),
        ],
      },
      {
        h: L('Hide messages', 'Скријте пораки'),
        p: [
          L('Use the chat-box option to hide messages from a selected player when the goal is simply to stop seeing their messages.', 'Користете ја опцијата chat-box за да ги скриете пораките од избран играч кога целта е само да престанете да ги гледате.'),
        ],
      },
      {
        h: L('Report a message', 'Пријавете порака'),
        p: [
          L('Use the warning/report option for a message that violates Minecraft\'s rules.', 'Користете ја опцијата за предупредување/пријава за порака што ги крши правилата на Minecraft.'),
        ],
      },
      {
        h: L('Complete the report', 'Завршете ја пријавата'),
        p: [
          L('Select the relevant category, choose the message(s), add additional context if needed, and submit only a genuine report.', 'Изберете ја релевантната категорија, изберете ја пораката или пораките, додадете контекст ако треба и поднесете само вистинска пријава.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Do not create false reports as a test. For a parent demonstration, open the interface and explain the workflow without submitting a fabricated complaint.', 'Не поднесувајте лажни пријави како тест. За демонстрација, отворете го интерфејсот и објаснете го текот без да поднесете измислена жалба.'),
        ],
      },
    ],
  },
  'mc-kh-07': {
    id: 'mc-kh-07',
    track: 'minecraft',
    title: L('Blocking / Hiding a Player\'s Messages', 'Блокирање / криење пораки од играч'),
    tags: [L('Hide chat', 'Скриј чет'), L('Java', 'Java')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft\'s player-reporting interface can also be used to hide messages from another player. This is different from reporting the player to moderators. Hiding messages is a personal communication control: it changes what the child sees, while other players may still see the messages. Parents should teach children to use this option when they simply do not want to see another player\'s messages.', 'Интерфејсот за пријавување играчи во Minecraft може да се користи и за криење пораки од друг играч. Тоа е различно од пријавување кај модератори. Криењето пораки е лична контрола на комуникација: го менува она што детето го гледа, додека други играчи сè уште може да ги гледаат пораките. Родителите треба да ги научат децата да ја користат оваа опција кога едноставно не сакаат да гледаат туѓи пораки.'),
        ],
      },
      {
        h: L('Open the reporting interface', 'Отворете го интерфејсот за пријавување'),
        ol: [
          L('Join the relevant Java multiplayer session.', 'Приклучете се на релевантната Java мултиплеер сесија.'),
          L('Open the pause menu.', 'Отворете го менито за пауза.'),
          L('Select Player Reporting.', 'Изберете Player Reporting.'),
        ],
      },
      {
        h: L('Select the player', 'Изберете го играчот'),
        p: [
          L('Find the player whose messages you want to hide.', 'Најдете го играчот чии пораки сакате да ги скриете.'),
        ],
      },
      {
        h: L('Use the chat-box button', 'Користете го копчето chat-box'),
        p: [
          L('Select the chat-box/hide option next to the player\'s name.', 'Изберете ја опцијата chat-box/hide до името на играчот.'),
        ],
      },
      {
        h: L('Check the result', 'Проверете го резултатот'),
        p: [
          L('Return to the game and observe whether that player\'s messages are no longer visible to the child.', 'Вратете се во играта и проверете дали пораките на тој играч повеќе не се видливи за детето.'),
        ],
      },
      {
        h: L('Know the difference', 'Знајте ја разликата'),
        p: [
          L('Hiding messages is not the same as reporting. Reporting sends information to Minecraft moderators; hiding changes what the child sees.', 'Криењето пораки не е исто со пријавување. Пријавувањето испраќа информации до модераторите на Minecraft; криењето го менува она што детето го гледа.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Teach children to tell a parent or trusted adult if messages contain threats, coercion, requests for personal information, or other serious concerns.', 'Научете ги децата да кажат на родител или доверлив возрасен ако пораките содржат закани, притисок, барања за лични податоци или други сериозни проблеми.'),
        ],
      },
    ],
  },
  'mc-kh-08': {
    id: 'mc-kh-08',
    track: 'minecraft',
    title: L('Realms & Invitations', 'Realms и покани'),
    tags: [L('Realms', 'Realms'), L('Invites', 'Покани')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft Realms are online worlds hosted through Minecraft\'s service where invited players can play together. Access to Realms depends on account permissions and invitations. Parents can control whether a child can participate in multiplayer/Realms through Microsoft/Xbox settings. It is useful to understand both the permission to join multiplayer and the separate concept of receiving or accepting invitations.', 'Minecraft Realms се онлајн светови хостирани преку услугата на Minecraft каде поканети играчи можат да играат заедно. Пристапот зависи од дозволите на сметката и од поканите. Родителите можат да контролираат дали детето може да учествува во мултиплеер/Realms преку Microsoft/Xbox поставки. Корисно е да се разбере и дозволата за мултиплеер и одделниот концепт на примање или прифаќање покани.'),
        ],
      },
      {
        h: L('Check multiplayer permission', 'Проверете ја дозволата за мултиплеер'),
        ol: [
          L('Open the parent\'s Microsoft/Xbox privacy settings.', 'Отворете ги Microsoft/Xbox поставките за приватност на родителот.'),
          L('Select the child account.', 'Изберете ја детската сметка.'),
          L('Confirm that \'You can join multiplayer games\' is configured appropriately.', 'Потврдете дека „You can join multiplayer games“ е поставено соодветно.'),
        ],
      },
      {
        h: L('Check invitations', 'Проверете ги поканите'),
        p: [
          L('Review the communication/privacy settings for invitations and other player communication.', 'Прегледајте ги поставките за комуникација/приватност за покани и друга комуникација со играчи.'),
        ],
      },
      {
        h: L('Joining a Realm', 'Приклучување на Realm'),
        p: [
          L('A child normally needs an invitation from the Realm host. If the account has the required permission, the Realm can appear in Minecraft\'s multiplayer area.', 'Детето обично треба покана од домаќинот на Realm. Ако сметката ја има потребната дозвола, Realm може да се појави во мултиплеер делот на Minecraft.'),
        ],
      },
      {
        h: L('Review who the child plays with', 'Прегледајте со кого игра детето'),
        p: [
          L('Discuss the Realm members with the child and use Microsoft/Xbox social controls to manage unwanted contacts where available.', 'Разговарајте со детето за членовите на Realm и користете Microsoft/Xbox социјални контроли за да управувате со несакани контакти каде што е достапно.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Realms are different from a child\'s single-player world. A Realm is an online shared environment, so multiplayer and communication permissions matter.', 'Realms се различни од самостоен свет на детето. Realm е споделена онлајн средина, па дозволите за мултиплеер и комуникација се важни.'),
        ],
      },
    ],
  },
  'mc-kh-09': {
    id: 'mc-kh-09',
    track: 'minecraft',
    title: L('Joining Online Servers', 'Приклучување на онлајн сервери'),
    tags: [L('Servers', 'Сервери'), L('Multiplayer', 'Мултиплеер')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft servers allow players to join online multiplayer communities. Bedrock and Java have different server ecosystems, and the exact server list or connection process depends on the edition and device. For a child account, the Microsoft/Xbox multiplayer permission is an important prerequisite. Parents should understand that joining a server can expose a child to players outside their normal friends list.', 'Minecraft серверите им овозможуваат на играчите да се приклучат на онлајн мултиплеер заедници. Bedrock и Java имаат различни екосистеми на сервери, а точниот список или процес за поврзување зависи од изданието и уредот. За детска сметка, Microsoft/Xbox дозволата за мултиплеер е важен предуслов. Родителите треба да знаат дека влезот на сервер може да го изложи детето на играчи надвор од вообичаената листа пријатели.'),
        ],
      },
      {
        h: L('Confirm the edition', 'Потврдете го изданието'),
        p: [
          L('Check whether the child is using Java Edition or Bedrock Edition. The two editions do not share the same multiplayer servers.', 'Проверете дали детето користи Java Edition или Bedrock Edition. Двете изданија не ги споделуваат истите мултиплеер сервери.'),
        ],
      },
      {
        h: L('Check multiplayer permission', 'Проверете ја дозволата за мултиплеер'),
        p: [
          L('Make sure the Microsoft/Xbox account allows the child to join multiplayer games if online servers are permitted.', 'Осигурајте се дека Microsoft/Xbox сметката му дозволува на детето да се приклучи на мултиплеер ако онлајн серверите се дозволени.'),
        ],
      },
      {
        h: L('Open the multiplayer area', 'Отворете го делот за мултиплеер'),
        p: [
          L('In Minecraft, select Multiplayer/Servers according to the edition and device.', 'Во Minecraft изберете Multiplayer/Servers според изданието и уредот.'),
        ],
      },
      {
        h: L('Review before joining', 'Прегледајте пред да се приклучите'),
        p: [
          L('Check what type of server it is, whether chat is enabled, and whether the server is appropriate for the child.', 'Проверете каков е серверот, дали четот е вклучен и дали е соодветен за детето.'),
        ],
      },
      {
        h: L('Leave a server', 'Напуштете сервер'),
        p: [
          L('Teach the child how to leave the server and how to stop interacting with another player if something feels unsafe.', 'Научете го детето како да го напушти серверот и како да прекине интеракција со друг играч ако нешто се чувствува небезбедно.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should be especially careful with unfamiliar community servers because moderation, rules, and communication environments can vary.', 'Родителите треба да бидат особено внимателни со непознати заеднички сервери бидејќи модерацијата, правилата и комуникацијата можат да се разликуваат.'),
        ],
      },
    ],
  },
  'mc-kh-10': {
    id: 'mc-kh-10',
    track: 'minecraft',
    title: L('Realms & Realms Plus Purchases', 'Realms и Realms Plus купувања'),
    tags: [L('Purchases', 'Купувања'), L('Realms Plus', 'Realms Plus')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft Realms and Realms Plus are subscription-based online services. Parents can manage purchasing permissions through the Microsoft account and, depending on platform, through the platform\'s own store controls. The Minecraft account guide notes that parents can set permissions for purchasing packs or Realms/Realms Plus subscriptions. Parents should review purchase controls before allowing a child to access Marketplace or subscription features.', 'Minecraft Realms и Realms Plus се онлајн услуги со претплата. Родителите можат да управуваат со дозволи за купување преку Microsoft сметката и, зависно од платформата, преку контроли во нејзината продавница. Водичот за сметка наведува дека родителите можат да постават дозволи за купување пакети или претплати Realms/Realms Plus. Прегледајте ги контролите за купување пред да му дозволите на детето пристап до Marketplace или претплати.'),
        ],
      },
      {
        h: L('Review Microsoft family purchase controls', 'Прегледајте ги семејните контроли за купување'),
        ol: [
          L('Open Microsoft Family Safety or the Microsoft family account.', 'Отворете Microsoft Family Safety или Microsoft семејната сметка.'),
          L('Select the child.', 'Изберете го детето.'),
          L('Review purchase/permission settings.', 'Прегледајте ги поставките за купување/дозволи.'),
        ],
      },
      {
        h: L('Review Minecraft purchases', 'Прегледајте ги купувањата во Minecraft'),
        p: [
          L('Check whether the child can purchase Minecraft content or subscriptions through the Microsoft account.', 'Проверете дали детето може да купува содржина или претплати за Minecraft преку Microsoft сметката.'),
        ],
      },
      {
        h: L('Use platform controls too', 'Користете ги и контролите на платформата'),
        p: [
          L('If Minecraft is played on PlayStation, Nintendo Switch, mobile, or another platform, also review that platform\'s purchase/parental controls.', 'Ако Minecraft се игра на PlayStation, Nintendo Switch, мобилен или друга платформа, прегледајте ги и тамошните контроли за купување/родителска контрола.'),
        ],
      },
      {
        h: L('Require approval where appropriate', 'Барајте одобрување каде што е соодветно'),
        p: [
          L('Use the available family purchase-approval system if you want purchases to require adult approval.', 'Користете го достапниот семеен систем за одобрување купувања ако сакате купувањата да бараат одобрување од возрасен.'),
        ],
      },
      {
        h: L('Monitor subscriptions', 'Следете ги претплатите'),
        p: [
          L('Review active subscriptions and payment methods periodically.', 'Периодично прегледувајте ги активните претплати и начините на плаќање.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Do not rely on Minecraft settings alone for purchases. The Microsoft account and the console/mobile store may each have separate controls.', 'Не се потпирајте само на поставките во Minecraft за купувања. Microsoft сметката и продавницата на конзолата/мобилниот уред можат да имаат одделни контроли.'),
        ],
      },
    ],
  },
  'mc-kh-11': {
    id: 'mc-kh-11',
    track: 'minecraft',
    title: L('Marketplace & Minecoins', 'Marketplace и Minecoins'),
    tags: [L('Marketplace', 'Marketplace'), L('Minecoins', 'Minecoins')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('The Minecraft Marketplace is part of Bedrock Edition and offers maps, skin packs, texture packs, add-ons, and other content. Purchases can involve Minecoins or direct platform transactions. Parents should understand where the Marketplace appears and how purchases are controlled through the relevant Microsoft/platform account. This is especially useful when a child has access to a shared payment method.', 'Minecraft Marketplace е дел од Bedrock Edition и нуди мапи, пакети скинови, текстури, додатоци и друга содржина. Купувањата можат да вклучуваат Minecoins или директни трансакции на платформата. Родителите треба да знаат каде се појавува Marketplace и како се контролираат купувањата преку релевантната Microsoft/платформска сметка. Тоа е особено корисно кога детето има пристап до споделен начин на плаќање.'),
        ],
      },
      {
        h: L('Open Marketplace', 'Отворете Marketplace'),
        ol: [
          L('Start Minecraft Bedrock Edition.', 'Стартувајте Minecraft Bedrock Edition.'),
          L('Select Marketplace from the main menu.', 'Изберете Marketplace од главното мени.'),
        ],
      },
      {
        h: L('Understand Minecoins', 'Разберете ги Minecoins'),
        p: [
          L('Review whether the child account has Minecoins or another purchase balance available.', 'Проверете дали детската сметка има Minecoins или друго салдо за купување.'),
        ],
      },
      {
        h: L('Review account purchase controls', 'Прегледајте ги контролите за купување на сметката'),
        p: [
          L('Use Microsoft Family Safety and the relevant device/platform store to check purchase permissions and approval requirements.', 'Користете Microsoft Family Safety и релевантната продавница на уредот/платформата за да ги проверите дозволите за купување и барањата за одобрување.'),
        ],
      },
      {
        h: L('Set family rules', 'Поставете семејни правила'),
        p: [
          L('Decide whether the child may browse only, use existing Minecoins, or make purchases with adult approval.', 'Одлучете дали детето смее само да прелистува, да користи постојни Minecoins или да купува со одобрување од возрасен.'),
        ],
      },
      {
        h: L('Review purchase history', 'Прегледајте ја историјата на купувања'),
        p: [
          L('Use the relevant Microsoft/platform account tools to review transactions.', 'Користете ги алатките на релевантната Microsoft/платформска сметка за да ги прегледате трансакциите.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Marketplace content can be created by community creators. Parents should review content and purchase requests rather than assuming every Marketplace item is appropriate for every child.', 'Содржината на Marketplace може да ја создаваат креатори од заедницата. Родителите треба да ја прегледаат содржината и барањата за купување наместо да претпоставуваат дека секоја ставка е соодветна за секое дете.'),
        ],
      },
    ],
  },
  'mc-kh-12': {
    id: 'mc-kh-12',
    track: 'minecraft',
    title: L('Screen Time with Family Safety', 'Време пред екран со Family Safety'),
    tags: [L('Family Safety', 'Family Safety'), L('Screen time', 'Време пред екран')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft itself is not the only place where a parent can manage play time. Microsoft Family Safety can provide app and game limits for connected Windows, Xbox, and Android devices. This can be useful when the parent wants to manage Minecraft time as part of the child\'s overall digital routine. The exact availability depends on the connected device and family setup.', 'Minecraft не е единственото место каде родител може да го управува времето за игра. Microsoft Family Safety може да даде ограничувања за апликации и игри на поврзани Windows, Xbox и Android уреди. Тоа е корисно кога родителот сака да го управува времето за Minecraft како дел од вкупната дигитална рутина на детето. Точната достапност зависи од поврзаниот уред и семејното поставување.'),
        ],
      },
      {
        h: L('Open Family Safety', 'Отворете Family Safety'),
        ol: [
          L('Open the Microsoft Family Safety app or visit the Microsoft Family website.', 'Отворете ја апликацијата Microsoft Family Safety или посетете ја веб-страницата Microsoft Family.'),
          L('Sign in as the family organizer.', 'Најавете се како семеен организатор.'),
        ],
      },
      {
        h: L('Select the child', 'Изберете го детето'),
        p: [
          L('Choose the child\'s profile and select the relevant device/platform.', 'Изберете го профилот на детето и изберете го релевантниот уред/платформа.'),
        ],
      },
      {
        h: L('Open app and game limits', 'Отворете ограничувања за апликации и игри'),
        p: [
          L('Find Apps, features, and games or the current equivalent section.', 'Најдете Apps, features, and games или тековниот еквивалентен дел.'),
        ],
      },
      {
        h: L('Select Minecraft', 'Изберете Minecraft'),
        p: [
          L('Find Minecraft in the list of apps/games. If it appears more than once because of multiple devices, review each relevant entry.', 'Најдете Minecraft во списокот апликации/игри. Ако се појавува повеќе пати поради повеќе уреди, прегледајте го секој релевантен запис.'),
        ],
      },
      {
        h: L('Set the limit', 'Поставете го ограничувањето'),
        p: [
          L('Choose how much time the child can use Minecraft each day and, where available, when the game can be used.', 'Изберете колку време детето може да користи Minecraft секој ден и, каде што е достапно, кога играта може да се користи.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Microsoft states that app/game limits can extend across connected Windows, Xbox, and Android devices through Family Safety.', 'Microsoft наведува дека ограничувањата за апликации/игри можат да важат на поврзани Windows, Xbox и Android уреди преку Family Safety.'),
        ],
      },
    ],
  },
  'mc-kh-13': {
    id: 'mc-kh-13',
    track: 'minecraft',
    title: L('Activity Reporting & Family Safety', 'Извештаи за активност и Family Safety'),
    tags: [L('Family Safety', 'Family Safety'), L('Activity', 'Активност')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Microsoft Family Safety can provide family organizers with activity information for connected family members when reporting is enabled. This is broader than Minecraft itself: it can include information about app/game activity and other supported family-safety features. Parents should understand what information is available, what devices are connected, and how activity reporting works before relying on it as a monitoring tool.', 'Microsoft Family Safety може да им даде на семејните организатори информации за активност на поврзани членови кога извештаите се вклучени. Тоа е пошироко од самата Minecraft: може да вклучува информации за активност на апликации/игри и други поддржани функции. Родителите треба да разберат кои информации се достапни, кои уреди се поврзани и како работат извештаите пред да се потпрат на нив како алатка за следење.'),
        ],
      },
      {
        h: L('Open the family dashboard', 'Отворете го семејниот панел'),
        ol: [
          L('Sign in to Microsoft Family Safety as the family organizer.', 'Најавете се на Microsoft Family Safety како семеен организатор.'),
          L('Select the child.', 'Изберете го детето.'),
        ],
      },
      {
        h: L('Check connected devices', 'Проверете ги поврзаните уреди'),
        p: [
          L('Review which devices are connected to the family group and therefore may contribute to Family Safety information.', 'Прегледајте кои уреди се поврзани со семејната група и затоа можат да придонесуваат во информациите на Family Safety.'),
        ],
      },
      {
        h: L('Review activity reporting', 'Прегледајте ги извештаите за активност'),
        p: [
          L('Open the relevant activity/reporting section and check what information is available.', 'Отворете го релевантниот дел за активност/извештаи и проверете кои информации се достапни.'),
        ],
      },
      {
        h: L('Use the information appropriately', 'Користете ги информациите соодветно'),
        p: [
          L('Use reports to understand patterns and discuss digital habits with the child. Avoid treating activity reports as a complete record of everything a child does online.', 'Користете ги извештаите за да ги разберете навики и да разговарате со детето. Избегнувајте да ги третирате како целосен запис за сè што детето прави онлајн.'),
        ],
      },
      {
        h: L('Review privacy', 'Прегледајте ја приватноста'),
        p: [
          L('Explain to the child what family monitoring is enabled and what information the family can see.', 'Објаснете му на детето какво семејно следење е вклучено и кои информации семејството може да ги види.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Microsoft notes that activity reporting depends on the family group and connected devices. Availability can vary by platform.', 'Microsoft наведува дека извештаите за активност зависат од семејната група и поврзаните уреди. Достапноста може да се разликува по платформа.'),
        ],
      },
    ],
  },
  'mc-kh-14': {
    id: 'mc-kh-14',
    track: 'minecraft',
    title: L('App / Game Access & Device Controls', 'Пристап до апликации / игри и контроли на уред'),
    tags: [L('Family Safety', 'Family Safety'), L('Device', 'Уред')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Microsoft Family Safety can also be used to manage access to apps and games on supported devices. This can complement Minecraft\'s own multiplayer and communication permissions. For example, a parent may allow Minecraft but restrict when it can be used, or use family controls to manage access on a particular device. These controls operate at the device/account level rather than inside a Minecraft world.', 'Microsoft Family Safety може да се користи и за управување со пристап до апликации и игри на поддржани уреди. Тоа може да ги дополни дозволите за мултиплеер и комуникација во самата Minecraft. На пример, родител може да дозволи Minecraft но да ограничи кога може да се користи, или да управува со пристап на конкретен уред. Овие контроли работат на ниво на уред/сметка, не во внатрешноста на свет.'),
        ],
      },
      {
        h: L('Open Family Safety', 'Отворете Family Safety'),
        ol: [
          L('Sign in to Microsoft Family Safety.', 'Најавете се на Microsoft Family Safety.'),
          L('Select the child\'s profile.', 'Изберете го профилот на детето.'),
          L('Select the relevant Windows, Xbox, or mobile platform.', 'Изберете ја релевантната Windows, Xbox или мобилна платформа.'),
        ],
      },
      {
        h: L('Open Apps, features, and games', 'Отворете Apps, features, and games'),
        p: [
          L('Find the section for app/game access and limits.', 'Најдете го делот за пристап и ограничувања на апликации/игри.'),
        ],
      },
      {
        h: L('Find Minecraft', 'Најдете Minecraft'),
        p: [
          L('Locate Minecraft in the list of installed or used games.', 'Најдете Minecraft во списокот инсталирани или користени игри.'),
        ],
      },
      {
        h: L('Set access rules', 'Поставете правила за пристап'),
        p: [
          L('Depending on the platform and current Family Safety options, configure time limits or other available restrictions.', 'Зависно од платформата и тековните опции на Family Safety, поставете временски ограничувања или други достапни ограничувања.'),
        ],
      },
      {
        h: L('Check the device', 'Проверете го уредот'),
        p: [
          L('Confirm the rule on the child\'s device and repeat the check for any other device on which Minecraft is installed.', 'Потврдете го правилото на уредот на детето и повторете ја проверката за секој друг уред каде што е инсталиран Minecraft.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Family Safety controls and Minecraft account controls are separate layers. A parent may need to configure both.', 'Контролите на Family Safety и контролите на Minecraft сметката се одделни слоеви. Родителот може да треба да ги постави и двете.'),
        ],
      },
    ],
  },
  'mc-kh-15': {
    id: 'mc-kh-15',
    track: 'minecraft',
    title: L('Keep Minecraft & Security Updated', 'Чувајте Minecraft и безбедноста ажурирани'),
    tags: [L('Updates', 'Ажурирања'), L('Security', 'Безбедност')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Minecraft\'s parental and player-safety features have changed over time, and Mojang/Microsoft recommend keeping the game up to date. Minecraft\'s parental-controls guide states that safety features were added from version 1.16.4 onward and that parental controls are not provided for versions earlier than 1.16.4 or for modded game versions. Keeping the official game and the Microsoft account security settings current helps ensure the child has access to the latest available safety features.', 'Родителските и безбедносните функции на Minecraft се менувале со време, а Mojang/Microsoft препорачуваат играта да се чува ажурирана. Водичот за родителска контрола наведува дека безбедносните функции се додадени од верзија 1.16.4 натаму и дека родителска контрола не се обезбедува за постари верзии од 1.16.4 или за модифицирани верзии. Ажурираната официјална игра и тековните безбедносни поставки на Microsoft сметката помагаат детето да ги има најновите достапни заштити.'),
        ],
      },
      {
        h: L('Check the Minecraft version', 'Проверете ја верзијата на Minecraft'),
        p: [
          L('Open the Minecraft launcher/app and check whether an update is available. Install updates from the official platform/store.', 'Отворете го лансерот/апликацијата Minecraft и проверете дали има ажурирање. Инсталирајте ажурирања од официјалната платформа/продавница.'),
        ],
      },
      {
        h: L('Avoid outdated versions', 'Избегнувајте застарени верзии'),
        p: [
          L('Do not rely on old screenshots or old parental-control instructions without checking the current interface.', 'Не се потпирајте на стари слики од екран или стари упатства за родителска контрола без да го проверите тековниот интерфејс.'),
        ],
      },
      {
        h: L('Check Microsoft account security', 'Проверете ја безбедноста на Microsoft сметката'),
        p: [
          L('Review the Microsoft account\'s current security and recovery settings and make sure the parent controls the recovery information appropriately.', 'Прегледајте ги тековните поставки за безбедност и враќање на Microsoft сметката и осигурајте се дека родителот соодветно ги контролира податоците за враќање.'),
        ],
      },
      {
        h: L('Review parental settings again', 'Прегледајте ги повторно родителските поставки'),
        p: [
          L('After a major update, revisit multiplayer, communication, friends, Family Safety, and purchase settings.', 'По големо ажурирање, повторно прегледајте ги поставките за мултиплеер, комуникација, пријатели, Family Safety и купувања.'),
        ],
      },
      {
        h: L('Be careful with mods', 'Бидете внимателни со модови'),
        p: [
          L('Minecraft\'s official parental-control documentation states that parental controls are not provided for modded game versions. Parents should understand this before allowing modded installations for children.', 'Официјалната документација за родителска контрола наведува дека родителска контрола не се обезбедува за модифицирани верзии. Родителите треба да го знаат ова пред да дозволат модови за деца.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Feature names and menus can change. The safest approach is to verify settings after major Minecraft, Microsoft, or platform updates.', 'Имињата на функциите и менијата можат да се сменат. Најбезбедно е да ги проверите поставките по големи ажурирања на Minecraft, Microsoft или платформата.'),
        ],
      },
    ],
  }
}
