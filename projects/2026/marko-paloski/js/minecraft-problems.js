var MINECRAFT_PROBLEM_IDS = ['mc-uc-01', 'mc-uc-02', 'mc-uc-03', 'mc-uc-04', 'mc-uc-05', 'mc-uc-06', 'mc-uc-07', 'mc-uc-08', 'mc-uc-09', 'mc-uc-10', 'mc-uc-11', 'mc-uc-12', 'mc-uc-13', 'mc-uc-14', 'mc-uc-15']

var MINECRAFT_PROBLEM_CASES = {
  'mc-uc-01': {
    id: 'mc-uc-01',
    track: 'minecraft',
    title: L('Stranger Communication', 'Комуникација со непознати'),
    tags: [L('Communication', 'Комуникација'), L('Multiplayer', 'Мултиплеер')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that the child is regularly communicating with players they do not know while playing Minecraft multiplayer, on a server, or in a Realm.', 'Родител открива дека детето редовно комуницира со играчи што не ги познава додека игра Minecraft мултиплеер, на сервер или во Realm.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Unknown players can contact children through multiplayer environments, and a conversation can develop into requests for personal information, invitations, or attempts to move communication elsewhere.', 'Непознати играчи можат да контактираат деца преку мултиплеер, а разговорот може да прерасне во барања за лични податоци, покани или обид да се премести комуникацијата на друго место.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Close Minecraft and sign in to the parent\'s Microsoft/Xbox account.', 'Затворете Minecraft и најавете се на Microsoft/Xbox сметката на родителот.'),
          L('Open the child\'s account in Microsoft/Xbox Privacy and Online Safety settings.', 'Отворете ја сметката на детето во поставките Microsoft/Xbox Privacy and Online Safety.'),
          L('Open Privacy and locate the setting for who can communicate with the child using voice, text, or invites.', 'Отворете Privacy и најдете ја поставката кој може да комуницира со детето преку глас, текст или покани.'),
          L('Choose the appropriate option, such as Friends or Block, depending on the child\'s needs and the current options shown.', 'Изберете соодветна опција, како Friends или Block, според потребите на детето и тековните опции.'),
          L('Under Online Safety, review \'You can join multiplayer games\' and decide whether multiplayer should remain enabled.', 'Под Online Safety прегледајте „You can join multiplayer games“ и одлучете дали мултиплеер треба да остане вклучен.'),
          L('Restart Minecraft on the child\'s account and test the communication behavior using a controlled second account.', 'Рестартирајте Minecraft на сметката на детето и тестирајте ја комуникацијата со контролирана втора сметка.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can reduce communication from unknown players while keeping multiplayer available if that is appropriate.', 'Родителот може да ја намали комуникацијата од непознати играчи, а мултиплеер да остане достапен ако тоа е соодветно.'),
        ],
      },
    ],
  },
  'mc-uc-02': {
    id: 'mc-uc-02',
    track: 'minecraft',
    title: L('Cyberbullying / Harassment', 'Сајбермачење / вознемирување'),
    tags: [L('Mute', 'Занемување'), L('Block', 'Блокирање'), L('Report', 'Пријавување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child reports that another player repeatedly insults, targets, humiliates, threatens, or otherwise harasses them during Minecraft multiplayer.', 'Детето кажува дека друг играч постојано го навредува, таргетира, понижува, заканува или инаку го вознемирува во Minecraft мултиплеер.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Repeated harassment can make the child feel unsafe and can continue across worlds, servers, Realms, or Xbox network communication if the player remains unblocked.', 'Повторливото вознемирување може да го направи детето несигурно и да продолжи низ светови, сервери, Realms или Xbox мрежа ако играчот не е блокиран.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Ask the child what happened and save relevant information such as the player\'s gamertag and screenshots if safe to do so.', 'Прашајте го детето што се случило и зачувајте релевантни податоци како gamertag и слики ако е безбедно.'),
          L('In Minecraft, open the pause/player menu and locate the player.', 'Во Minecraft отворете го менито пауза/играчи и најдете го играчот.'),
          L('Use Mute to stop seeing the player\'s chat messages.', 'Користете Mute за да престанете да ги гледате пораките на играчот.'),
          L('Use Block if the child should prevent the player from contacting them.', 'Користете Block ако детето треба да спречи контакт со играчот.'),
          L('Use Report where the behavior violates Minecraft/Xbox rules.', 'Користете Report ако однесувањето ги крши правилата на Minecraft/Xbox.'),
          L('If the child needs to disengage immediately, leave the server, Realm, or multiplayer session.', 'Ако детето треба веднаш да се повлече, излезете од серверот, Realm или мултиплеер сесијата.'),
          L('If the incident is serious, keep the evidence and discuss it with a trusted adult.', 'Ако случката е сериозна, чувајте ги доказите и разговарајте со доверлив возрасен.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child can immediately reduce contact and the parent can use block/report tools for more serious or repeated behavior.', 'Детето може веднаш да го намали контактот, а родителот може да користи блокирање/пријавување за посериозно или повторливо однесување.'),
        ],
      },
    ],
  },
  'mc-uc-03': {
    id: 'mc-uc-03',
    track: 'minecraft',
    title: L('Repeated Friend Requests', 'Повторливи барања за пријателство'),
    tags: [L('Friends', 'Пријатели'), L('Xbox', 'Xbox')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child receives repeated friend requests from players they do not know and accepts some because they want to play together.', 'Детето добива повторливи барања за пријателство од играчи што не ги познава и некои ги прифаќа затоа што сака да игра заедно.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Adding someone as a friend can make it easier for that person to appear in invite lists and join the child\'s online play. A child may not understand that an online friend is still an unknown person in real life.', 'Додавањето пријател олеснува тоа лице да се појави во листи за покани и да се приклучи на онлајн играњето. Детето може да не разбере дека онлајн пријател сепак е непознато лице во живо.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Open the Microsoft/Xbox family or privacy settings for the child\'s account.', 'Отворете ги семејните или приватност поставки на Microsoft/Xbox за сметката на детето.'),
          L('Under Online Safety, find the setting for adding friends/following others.', 'Под Online Safety најдете ја поставката за додавање пријатели/следење други.'),
          L('Set it to Allow or Block according to the family\'s rules.', 'Поставете Allow или Block според семејните правила.'),
          L('For Java Edition, also review the separate privacy setting for who can send friend requests.', 'За Java Edition прегледајте ја и посебната поставка кој може да праќа барања за пријателство.'),
          L('Review the child\'s current Xbox/Microsoft friends list.', 'Прегледајте ја тековната Xbox/Microsoft листа пријатели на детето.'),
          L('Remove or block unfamiliar contacts where appropriate.', 'Отстранете или блокирајте непознати контакти каде што е соодветно.'),
          L('Explain that the child should add only people they recognize and trust.', 'Објаснете дека детето треба да додава само луѓе што ги препознава и им верува.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can limit who the child can add and reduce unnecessary contacts in the child\'s online network.', 'Родителот може да ограничи кого детето може да додаде и да ги намали непотребните контакти во онлајн мрежата.'),
        ],
      },
    ],
  },
  'mc-uc-04': {
    id: 'mc-uc-04',
    track: 'minecraft',
    title: L('Private / Direct Communication', 'Приватна / директна комуникација'),
    tags: [L('Privacy', 'Приватност'), L('Invites', 'Покани')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that the child is receiving private messages or invitations from players they do not know and wants to understand what communication is possible.', 'Родител открива дека детето добива приватни пораки или покани од играчи што не ги познава и сака да разбере каква комуникација е можна.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Private or direct communication can be less visible to parents than public game chat and can provide another route for unwanted contact.', 'Приватната или директната комуникација може да биде помалку видлива за родители од јавниот чет и да биде уште една патека за несакан контакт.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Sign in to the parent\'s Microsoft/Xbox account.', 'Најавете се на Microsoft/Xbox сметката на родителот.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Privacy settings.', 'Отворете ги поставките Privacy.'),
          L('Find \'Others can communicate with voice, text, or invites\' or the current equivalent.', 'Најдете „Others can communicate with voice, text, or invites“ или тековниот еквивалент.'),
          L('Review the options shown, such as Everyone, Friends, or Block.', 'Прегледајте ги опциите, како Everyone, Friends или Block.'),
          L('Select the appropriate restriction and save/submit the setting.', 'Изберете соодветно ограничување и зачувајте/поднесете ја поставката.'),
          L('Restart Minecraft and test communication/invitations with a controlled account.', 'Рестартирајте Minecraft и тестирајте комуникација/покани со контролирана сметка.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent understands who can communicate with the child and can reduce direct contact from unknown users.', 'Родителот разбира кој може да комуницира со детето и може да го намали директниот контакт од непознати корисници.'),
        ],
      },
    ],
  },
  'mc-uc-05': {
    id: 'mc-uc-05',
    track: 'minecraft',
    title: L('Voice Chat / Voice Communication', 'Гласовен чет / гласовна комуникација'),
    tags: [L('Voice', 'Глас'), L('Platform controls', 'Контроли на платформа')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child communicates with other players using voice while playing Minecraft through a supported platform, server, or communication system.', 'Детето комуницира со други играчи преку глас додека игра Minecraft на поддржана платформа, сервер или систем за комуникација.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Voice communication can make interactions more personal and immediate. Minecraft\'s parent guidance recommends using platform-level controls where available to limit who a child can communicate with.', 'Гласовната комуникација ги прави интеракциите полични и подиректни. Насоките за родители на Minecraft препорачуваат контроли на ниво на платформа, каде што има, за да се ограничи со кого детето може да комуницира.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Identify how the child is communicating by voice: Minecraft/platform chat or another service.', 'Идентификувајте како детето комуницира со глас: Minecraft/платформа или друга услуга.'),
          L('Open the relevant Microsoft/Xbox Privacy and Online Safety settings.', 'Отворете ги соодветните поставки Microsoft/Xbox Privacy and Online Safety.'),
          L('Find the communication setting covering voice, text, or invites.', 'Најдете ја поставката што покрива глас, текст или покани.'),
          L('Choose Friends or Block when the goal is to prevent communication from unknown players.', 'Изберете Friends или Block кога целта е да се спречи комуникација од непознати играчи.'),
          L('Check the child\'s console/device parental controls as well, because some voice features are platform-specific.', 'Проверете ги и родителските контроли на конзолата/уредот, затоа што некои гласовни функции се специфични за платформата.'),
          L('Test with a controlled account and confirm whether the child can still receive voice communication.', 'Тестирајте со контролирана сметка и потврдете дали детето сè уште може да прима глас.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can reduce communication from unknown users, but the exact voice controls depend on the edition, platform, and communication service.', 'Родителот може да ја намали комуникацијата од непознати корисници, но точните гласовни контроли зависат од изданието, платформата и услугата за комуникација.'),
        ],
      },
    ],
  },
  'mc-uc-06': {
    id: 'mc-uc-06',
    track: 'minecraft',
    title: L('Unknown Players on a Server', 'Непознати играчи на сервер'),
    tags: [L('Servers', 'Сервери'), L('Multiplayer', 'Мултиплеер')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child joins a public or community Minecraft server and begins playing with people the family does not know.', 'Детето влегува на јавен или заеднички Minecraft сервер и почнува да игра со луѓе што семејството не ги познава.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Servers can expose children to large communities with different moderation systems and social norms. The child may encounter strangers even if they only intended to play a game.', 'Серверите можат да ги изложат децата на големи заедници со различни системи за модерација. Детето може да наиде на непознати дури и ако сакало само да игра.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Ask which server the child is using and whether it is an official/in-game listed server or another community server.', 'Прашајте кој сервер го користи детето и дали е официјален/наведен во играта или друг заеднички сервер.'),
          L('Review the server\'s rules and moderation information with the child.', 'Прегледајте ги правилата и модерацијата на серверот заедно со детето.'),
          L('Confirm that the Microsoft/Xbox account allows multiplayer only if the family has chosen to permit it.', 'Потврдете дека Microsoft/Xbox сметката дозволува мултиплеер само ако семејството тоа го избрало.'),
          L('Review the communication setting and choose Friends or Block if appropriate.', 'Прегледајте ја поставката за комуникација и изберете Friends или Block ако е соодветно.'),
          L('Teach the child how to mute, block, and report players.', 'Научете го детето како да занемува, блокира и пријавува играчи.'),
          L('If the server feels unsafe, leave it and choose a more controlled multiplayer environment.', 'Ако серверот не е безбеден, излезете и изберете поконтролирана мултиплеер средина.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent understands that multiplayer access and communication are separate controls and can choose a more restricted environment.', 'Родителот разбира дека мултиплеер пристапот и комуникацијата се одделни контроли и може да избере поограничена средина.'),
        ],
      },
    ],
  },
  'mc-uc-07': {
    id: 'mc-uc-07',
    track: 'minecraft',
    title: L('Moving Chat Outside Minecraft', 'Преместување на четот надвор од Minecraft'),
    tags: [L('Off-platform', 'Надвор од платформата'), L('Block / Report', 'Блокирање / пријавување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A player the child met in Minecraft asks them to continue talking through Discord, Snapchat, another game, text messages, or another service.', 'Играч што детето го запознало во Minecraft бара разговорот да продолжи преку Discord, Snapchat, друга игра, пораки или друга услуга.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Moving communication outside Minecraft can remove some of the platform\'s built-in reporting and moderation mechanisms and can make it harder for parents to understand who the child is communicating with.', 'Преместувањето на комуникацијата надвор од Minecraft ги отстранува дел од вградените механизми за пријавување и модерација и им отежнува на родителите да разберат со кого детето разговара.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Ask the child what the player requested and whether any contact details were already exchanged.', 'Прашајте го детето што побарал играчот и дали веќе се разменети податоци за контакт.'),
          L('Identify the player\'s gamertag and save relevant evidence if appropriate.', 'Идентификувајте го gamertag-от и зачувајте релевантни докази ако е соодветно.'),
          L('Block the player using the available Minecraft/Xbox block function.', 'Блокирајте го играчот со достапната функција за блокирање на Minecraft/Xbox.'),
          L('Report the player if the behavior violates the relevant rules.', 'Пријавете го играчот ако однесувањето ги крши релевантните правила.'),
          L('Review the child\'s communication settings and consider restricting communication to Friends or Block.', 'Прегледајте ги поставките за комуникација и разгледајте ограничување на Friends или Block.'),
          L('Establish a family rule that children do not move conversations with unknown players to another service without adult awareness.', 'Договорете семејно правило дека децата не ги преместуваат разговорите со непознати играчи на друга услуга без знаење на возрасен.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child stops the unwanted interaction and understands that moving to another platform is a reason to involve a trusted adult.', 'Детето ја прекинува несаканата интеракција и разбира дека преместувањето на друга платформа е причина да се вклучи доверлив возрасен.'),
        ],
      },
    ],
  },
  'mc-uc-08': {
    id: 'mc-uc-08',
    track: 'minecraft',
    title: L('Child Shares Personal Information', 'Детето споделува лични податоци'),
    tags: [L('Privacy', 'Приватност'), L('Personal data', 'Лични податоци')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child tells another player their real name, age, school, city, address, phone number, or another identifying detail.', 'Детето му кажува на друг играч вистинско име, возраст, училиште, град, адреса, телефон или друг идентификациски податок.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Information that seems harmless by itself can become sensitive when combined with other details. Minecraft\'s own safety guidance advises children not to share personal information such as name, age, school, or location indicators.', 'Податоци што изгледаат безопасно сами по себе можат да станат чувствителни кога ќе се комбинираат. Насоките за безбедност на Minecraft советуваат децата да не споделуваат име, возраст, училиште или показатели за локација.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Ask the child exactly what information was shared and with whom.', 'Прашајте го детето точно кои податоци се споделени и со кого.'),
          L('Identify and block the receiving player if appropriate.', 'Идентификувајте и блокирајте го играчот што ги добил податоците ако е соодветно.'),
          L('Report the interaction if it involved suspicious or inappropriate behavior.', 'Пријавете ја интеракцијата ако имало сомнително или несоодветно однесување.'),
          L('Review the child\'s communication/privacy settings.', 'Прегледајте ги поставките за комуникација/приватност на детето.'),
          L('If the information was highly sensitive, save relevant evidence and consider changing exposed account information where possible.', 'Ако податоците биле многу чувствителни, зачувајте докази и разгледајте промена на изложените информации на сметката каде што е можно.'),
          L('Explain which types of information should remain private and why.', 'Објаснете кои типови податоци треба да останат приватни и зошто.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The immediate contact is addressed while the parent also helps the child understand what personal information should remain private.', 'Непосредниот контакт е решен, а родителот му помага на детето да разбере кои лични податоци треба да останат приватни.'),
        ],
      },
    ],
  },
  'mc-uc-09': {
    id: 'mc-uc-09',
    track: 'minecraft',
    title: L('Inappropriate Server or Community', 'Несоодветен сервер или заедница'),
    tags: [L('Servers', 'Сервери'), L('Moderation', 'Модерација')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child joins a server or multiplayer community where the content, language, player behavior, or community environment is not appropriate for them.', 'Детето влегува на сервер или мултиплеер заедница каде содржината, јазикот, однесувањето или средината не се соодветни за него.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Minecraft includes many different multiplayer environments. Server rules, moderation, chat filtering, and community behavior can differ, especially outside official/in-game server listings.', 'Minecraft има многу различни мултиплеер средини. Правила, модерација, филтрирање на чет и однесување можат да се разликуваат, особено надвор од официјалните листи сервери.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Identify the server and Minecraft edition.', 'Идентификувајте го серверот и изданието на Minecraft.'),
          L('Review the server\'s rules and moderation information.', 'Прегледајте ги правилата и модерацијата на серверот.'),
          L('Check whether the server is listed through Minecraft\'s supported/in-game server system or is an independently selected server.', 'Проверете дали серверот е наведен преку поддржаниот систем во играта или е самостојно избран.'),
          L('Review the child\'s communication settings.', 'Прегледајте ги поставките за комуникација на детето.'),
          L('If the environment is inappropriate, have the child leave the server.', 'Ако средината е несоодветна, нека детето излезе од серверот.'),
          L('Use the server\'s own reporting system where available and Minecraft/Xbox reporting when the behavior falls under those systems.', 'Користете го системот за пријавување на серверот каде што има, и пријавување на Minecraft/Xbox кога однесувањето паѓа под тие системи.'),
          L('Choose a more appropriate server or private Realm with known players if multiplayer is still desired.', 'Изберете посоодветен сервер или приватен Realm со познати играчи ако сè уште сакате мултиплеер.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can remove the child from the problematic environment and choose a more controlled multiplayer setting.', 'Родителот може да го тргне детето од проблематичната средина и да избере поконтролирана мултиплеер поставка.'),
        ],
      },
    ],
  },
  'mc-uc-10': {
    id: 'mc-uc-10',
    track: 'minecraft',
    title: L('Unwanted Realm Invitation', 'Несакана покана за Realm'),
    tags: [L('Realms', 'Realms'), L('Invites', 'Покани')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child receives an invitation to join a Minecraft Realm hosted by someone they do not know.', 'Детето добива покана да се приклучи на Minecraft Realm хостиран од некој што не го познава.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Realms are shared online worlds. An invitation can give the child access to a private multiplayer environment with other players, so parents should understand who is inviting the child and whether the account is permitted to join multiplayer.', 'Realms се споделени онлајн светови. Поканата може да му даде на детето пристап до приватна мултиплеер средина со други играчи, па родителите треба да знаат кој кани и дали сметката смее да влегува во мултиплеер.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Ask the child who sent the invitation and whether they know that person in real life.', 'Прашајте го детето кој ја пратил поканата и дали го познава тоа лице во живо.'),
          L('Review the child\'s Microsoft/Xbox friends list.', 'Прегледајте ја Microsoft/Xbox листата пријатели на детето.'),
          L('If the sender is unwanted, block the player.', 'Ако испраќачот е несакан, блокирајте го играчот.'),
          L('Review the \'You can join multiplayer games\' permission in Online Safety.', 'Прегледајте ја дозволата „You can join multiplayer games“ во Online Safety.'),
          L('Review the communication/invitation setting under Privacy.', 'Прегледајте ја поставката за комуникација/покани под Privacy.'),
          L('If the family allows Realms, teach the child to join only Realms hosted by people they recognize and trust.', 'Ако семејството дозволува Realms, научете го детето да влегува само во Realms хостирани од луѓе што ги препознава и им верува.'),
          L('If necessary, disable multiplayer/Realm access completely.', 'Ако треба, целосно исклучете мултиплеер/Realm пристап.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can prevent unwanted contact and decide whether Realm access is appropriate for the child.', 'Родителот може да спречи несакан контакт и да одлучи дали пристапот до Realm е соодветен за детето.'),
        ],
      },
    ],
  },
  'mc-uc-11': {
    id: 'mc-uc-11',
    track: 'minecraft',
    title: L('Griefing / Destroyed World', 'Уништување / уништен свет'),
    tags: [L('Griefing', 'Уништување'), L('Permissions', 'Дозволи')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('Another player destroys builds, steals items, attacks the child, or otherwise disrupts a shared Minecraft world.', 'Друг играч уништува градби, краде предмети, го напаѓа детето или инаку го нарушува споделениот Minecraft свет.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Griefing can be upsetting and can cause loss of work or property in a shared world. The response depends on whether the world is local, a Realm, or a community server.', 'Уништувањето може да биде вознемирувачко и да предизвика загуба на работа или имот во споделен свет. Одговорот зависи од тоа дали светот е локален, Realm или заеднички сервер.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Identify where the incident happened: local world, Realm, or server.', 'Идентификувајте каде се случило: локален свет, Realm или сервер.'),
          L('If the player is currently present, use the pause/player menu to mute or block them where available.', 'Ако играчот е присутен, користете го менито пауза/играчи за да го занемите или блокирате каде што има.'),
          L('In a shared world/Realm, review player permissions and remove the player if the world owner can do so.', 'Во споделен свет/Realm прегледајте ги дозволите и отстранете го играчот ако сопственикот може.'),
          L('If the incident occurred on a community server, use the server\'s moderation/reporting system.', 'Ако се случило на заеднички сервер, користете го системот за модерација/пријавување на серверот.'),
          L('Report serious behavior through the appropriate Minecraft/Xbox reporting route when applicable.', 'Пријавете сериозно однесување преку соодветната патека на Minecraft/Xbox кога важи.'),
          L('Review who has access to the child\'s world and invite only trusted players.', 'Прегледајте кој има пристап до светот на детето и канете само доверливи играчи.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can remove unwanted players and reduce the chance of the same person accessing the child\'s shared world again.', 'Родителот може да отстрани несакани играчи и да ја намали шансата истото лице повторно да пристапи до споделениот свет.'),
        ],
      },
    ],
  },
  'mc-uc-12': {
    id: 'mc-uc-12',
    track: 'minecraft',
    title: L('Scam / Free Minecoins or Items', 'Измама / бесплатни Minecoins или предмети'),
    tags: [L('Scams', 'Измами'), L('Account security', 'Безбедност на сметка')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A player tells the child they can get free Minecoins, skins, items, ranks, or other rewards if they click a link, share an account code, or provide login information.', 'Играч му кажува на детето дека може да добие бесплатни Minecoins, скинови, предмети, рангови или други награди ако кликне линк, сподели код или даде податоци за најава.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Scams can target children because virtual rewards appear attractive. Sharing credentials or verification codes can lead to account compromise or financial loss.', 'Измамите ги таргетираат децата затоа што виртуелните награди изгледаат привлечно. Споделувањето лозинки или кодови за потврда може да доведе до компромитирана сметка или финансиска загуба.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Tell the child not to click the link or provide any password, verification code, or recovery information.', 'Кажете му на детето да не клика на линкот и да не дава лозинка, код за потврда или податоци за враќање.'),
          L('Identify the player\'s gamertag and save relevant evidence.', 'Идентификувајте го gamertag-от и зачувајте релевантни докази.'),
          L('Block the player.', 'Блокирајте го играчот.'),
          L('Report the player/content using the appropriate Minecraft/Xbox reporting mechanism.', 'Пријавете го играчот/содржината преку соодветниот механизам на Minecraft/Xbox.'),
          L('If the child already shared credentials or codes, immediately secure the Microsoft account and change the password through the official Microsoft process.', 'Ако детето веќе споделило податоци или кодови, веднаш обезбедете ја Microsoft сметката и сменете ја лозинката преку официјалниот процес на Microsoft.'),
          L('Review account security and recovery information.', 'Прегледајте ја безбедноста на сметката и податоците за враќање.'),
          L('Explain that legitimate support will not ask the child to share a login verification code with another player.', 'Објаснете дека легитимна поддршка нема да бара детето да сподели код за најава со друг играч.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The immediate contact is stopped and the parent can secure the account if information was already shared.', 'Непосредниот контакт е запрен, а родителот може да ја обезбеди сметката ако веќе се споделени податоци.'),
        ],
      },
    ],
  },
  'mc-uc-13': {
    id: 'mc-uc-13',
    track: 'minecraft',
    title: L('Unauthorized Minecraft Purchase', 'Неовластено купување во Minecraft'),
    tags: [L('Marketplace', 'Marketplace'), L('Minecoins', 'Minecoins')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A child makes or attempts to make a purchase involving Minecraft Marketplace content, Minecoins, Realms, or another paid feature without the parent\'s permission.', 'Детето прави или се обидува да направи купување на содржина од Minecraft Marketplace, Minecoins, Realms или друга платена функција без дозвола на родителот.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Minecraft purchases can involve the Microsoft account or the platform store used by the device. A parent therefore needs to check both Minecraft/Microsoft family controls and the device\'s store controls.', 'Купувањата во Minecraft можат да ја вклучат Microsoft сметката или продавницата на уредот. Затоа родителот треба да ги провери и семејните контроли на Minecraft/Microsoft и контролите на продавницата на уредот.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Check the Microsoft Family group and select the child\'s account.', 'Проверете ја Microsoft Family групата и изберете ја сметката на детето.'),
          L('Review purchase/approval settings available for the child\'s Microsoft account.', 'Прегледајте ги поставките за купување/одобрување за Microsoft сметката на детето.'),
          L('If Minecraft is played on a console or mobile device, review that platform\'s parental purchase controls too.', 'Ако Minecraft се игра на конзола или телефон, прегледајте ги и родителските контроли за купување на таа платформа.'),
          L('Make sure the child does not have unrestricted access to the parent\'s payment method.', 'Осигурајте се дека детето нема слободен пристап до начинот на плаќање на родителот.'),
          L('Review purchase history through the relevant Microsoft/platform account.', 'Прегледајте ја историјата на купувања преку соодветната Microsoft/платформска сметка.'),
          L('If an unauthorized purchase already occurred, follow the relevant Microsoft/platform support process rather than making another purchase as a test.', 'Ако веќе има неовластено купување, следете го процесот за поддршка на Microsoft/платформата наместо да правите ново купување како тест.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent has a purchase-approval or restriction mechanism and understands that Minecraft purchases may involve more than one control layer.', 'Родителот има механизам за одобрување или ограничување на купување и разбира дека купувањата во Minecraft можат да вклучуваат повеќе слоеви контрола.'),
        ],
      },
    ],
  },
  'mc-uc-14': {
    id: 'mc-uc-14',
    track: 'minecraft',
    title: L('Child Doesn\'t Know How to Report', 'Детето не знае како да пријави'),
    tags: [L('Reporting', 'Пријавување'), L('Mute / Block', 'Занемување / блокирање')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child encounters harassment, bullying, threats, inappropriate chat, or another serious issue but does not know how to report it.', 'Детето наидува на вознемирување, мачење, закани, несоодветен чет или друг сериозен проблем, но не знае како да пријави.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Safety tools are useful only when children know where they are and when to use them. Minecraft provides player-reporting tools, including Player Reporting in Java Edition, and also provides broader reporting routes.', 'Алатките за безбедност се корисни само кога децата знаат каде се и кога да ги користат. Minecraft нуди алатки за пријавување играчи, вклучувајќи Player Reporting во Java Edition, и пошироки патеки за пријавување.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Teach the child the difference between Mute, Block, and Report.', 'Научете го детето која е разликата меѓу Mute, Block и Report.'),
          L('In Java Edition multiplayer, open the pause menu and select Player Reporting.', 'Во Java Edition мултиплеер отворете го менито пауза и изберете Player Reporting.'),
          L('Select the player and choose the relevant message/report option.', 'Изберете го играчот и соодветната опција за порака/пријава.'),
          L('Select the appropriate report category and provide context when requested.', 'Изберете ја соодветната категорија и дајте контекст кога се бара.'),
          L('For Bedrock or other situations, use the reporting route provided by the current game/platform interface or Minecraft\'s official reporting support.', 'За Bedrock или други ситуации користете ја патеката за пријавување на тековниот интерфејс или официјалната поддршка на Minecraft.'),
          L('Do not submit false or retaliatory reports.', 'Не поднесувајте лажни или одмазднички пријави.'),
          L('Tell a trusted adult when the incident is serious, confusing, or involves threats or requests for personal information.', 'Кажете му на доверлив возрасен кога случката е сериозна, збунувачка или вклучува закани или барања за лични податоци.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child has a clear response procedure instead of simply leaving the situation without knowing what to do.', 'Детето има јасна постапка за реакција наместо само да ја напушти ситуацијата без да знае што да прави.'),
        ],
      },
    ],
  },
  'mc-uc-15': {
    id: 'mc-uc-15',
    track: 'minecraft',
    title: L('Account Compromise / Lost Access', 'Компромитирана сметка / изгубен пристап'),
    tags: [L('Microsoft account', 'Microsoft сметка'), L('Recovery', 'Враќање')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The parent suspects that someone has accessed the child\'s Microsoft/Minecraft account, changed information, or obtained a password or verification code.', 'Родителот се сомнева дека некој пристапил до Microsoft/Minecraft сметката на детето, сменил податоци или добил лозинка или код за потврда.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Minecraft uses a Microsoft/Xbox account for many online features. If that account is compromised, the issue can affect Minecraft access as well as the broader Microsoft account.', 'Minecraft користи Microsoft/Xbox сметка за многу онлајн функции. Ако таа сметка е компромитирана, проблемот може да го зафати и пристапот до Minecraft и пошироката Microsoft сметка.'),
        ],
      },
      {
        h: L('Step-by-step solution in Minecraft', 'Чекор по чекор во Minecraft'),
        ol: [
          L('Stop sharing any additional passwords or verification codes and tell the child not to respond to suspicious requests.', 'Престанете да споделувате лозинки или кодови и кажете му на детето да не одговара на сомнителни барања.'),
          L('From a trusted device, secure the Microsoft account using Microsoft\'s official account-security/recovery process.', 'Од доверлив уред обезбедете ја Microsoft сметката преку официјалниот процес за безбедност/враќање на Microsoft.'),
          L('Change the account password if the account is still accessible.', 'Сменете ја лозинката ако сметката сè уште е достапна.'),
          L('Review the account\'s security information and recovery methods.', 'Прегледајте ги безбедносните информации и методите за враќање.'),
          L('Review recent account activity/sign-in information where available and investigate unfamiliar activity.', 'Прегледајте ја скорешната активност/најави каде што има и истражете непозната активност.'),
          L('Review Minecraft multiplayer, communication, and purchase settings again after securing the account.', 'Прегледајте ги повторно поставките за мултиплеер, комуникација и купување откако ќе ја обезбедите сметката.'),
          L('If access has been lost, use Microsoft\'s official account recovery process rather than trying to regain the account through another player\'s help.', 'Ако пристапот е изгубен, користете го официјалниот процес за враќање на Microsoft наместо помош од друг играч.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent secures the Microsoft account first, then checks Minecraft-specific permissions and purchases again.', 'Родителот прво ја обезбедува Microsoft сметката, потоа повторно ги проверува дозволите и купувањата специфични за Minecraft.'),
        ],
      },
    ],
  }
}
