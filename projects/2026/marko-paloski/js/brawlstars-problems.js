var BRAWL_PROBLEM_IDS = ['bs-uc-01', 'bs-uc-02', 'bs-uc-03', 'bs-uc-04', 'bs-uc-05', 'bs-uc-06', 'bs-uc-07', 'bs-uc-08', 'bs-uc-09', 'bs-uc-10', 'bs-uc-11', 'bs-uc-12', 'bs-uc-13', 'bs-uc-14', 'bs-uc-15']

var BRAWL_PROBLEM_CASES = {
  'bs-uc-01': {
    id: 'bs-uc-01',
    track: 'brawlstars',
    title: L('Stranger Chat / Unknown Player', 'Чет со непознати / непознат играч'),
    tags: [L('Chat', 'Чет'), L('Clubs', 'Клубови')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that the child is chatting with people they do not know through Brawl Stars Club Chat, team communication, or other social features.', 'Родител открива дека детето четува со луѓе што не ги познава преку Club Chat во Brawl Stars, тимска комуникација или други социјални функции.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Unknown players may try to build a relationship, ask personal questions, offer rewards, or move the conversation elsewhere. Supercell recommends that children leave a team or game if they feel uncomfortable and tell a trusted adult.', 'Непознати играчи може да се обидат да градат однос, да поставуваат лични прашања, да нудат награди или да го преместат разговорот на друго место. Supercell препорачува децата да го напуштат тимот или играта ако им е непријатно и да кажат на доверлив возрасен.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Ask the child where the conversation happened and identify the player\'s name/ID if possible.', 'Прашајте го детето каде се случил разговорот и идентификувајте го името/ID на играчот ако е можно.'),
          L('Open the player\'s profile or the relevant Club/team area.', 'Отворете го профилот на играчот или релевантниот дел Club/тим.'),
          L('If the player is a current friend or connection, remove the connection where the current interface allows it.', 'Ако играчот е тековен пријател или врска, отстранете ја врската каде што тековниот интерфејс дозволува.'),
          L('Use the available Report option if the player has violated Supercell\'s rules.', 'Користете ја достапната опција Report ако играчот ги прекршил правилата на Supercell.'),
          L('If the interaction happened in Club Chat, leave the Club if necessary.', 'Ако интеракцијата била во Club Chat, напуштете го клубот ако треба.'),
          L('Review the child\'s age and whether the account is treated as a Young Player. Young Players receive stronger chat filtering and can only join Family-Friendly Clubs.', 'Прегледајте ја возраста на детето и дали сметката се третира како Young Player. Young Players добиваат посилно филтрирање на чет и можат да се приклучат само на Family-Friendly клубови.'),
          L('Explain to the child that they should not continue private conversations with unknown players without adult awareness.', 'Објаснете му на детето дека не треба да продолжува приватни разговори со непознати играчи без свесност на возрасен.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The unwanted interaction is stopped and the child knows when to leave, block/report, and tell a trusted adult.', 'Несаканата интеракција е запрена и детето знае кога да излезе, да блокира/пријави и да каже на доверлив возрасен.'),
        ],
      },
    ],
  },
  'bs-uc-02': {
    id: 'bs-uc-02',
    track: 'brawlstars',
    title: L('Cyberbullying / Harassment', 'Сајбермачење / вознемирување'),
    tags: [L('Report', 'Пријавување'), L('Harassment', 'Вознемирување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A child reports that another player repeatedly insults, mocks, targets, or deliberately disrupts them during Brawl Stars matches or in Club Chat.', 'Дете кажува дека друг играч постојано го навредува, се потсмева, го таргетира или намерно го попречува за време на мечеви во Brawl Stars или во Club Chat.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Repeated harassment can make the child uncomfortable and may continue if the player remains in the same social environment. Brawl Stars provides reporting tools for disruptive content and players.', 'Повтореното вознемирување може да го направи детето непријатно и може да продолжи ако играчот остане во истата социјална средина. Brawl Stars нуди алатки за пријавување на вознемирувачка содржина и играчи.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Ask the child what happened and identify the player if possible.', 'Прашајте го детето што се случило и идентификувајте го играчот ако е можно.'),
          L('If the issue is a chat message, open the relevant chat.', 'Ако проблемот е чет-порака, отворете го релевантниот чет.'),
          L('Tap the disruptive message and choose Report.', 'Допрете ја вознемирувачката порака и изберете Report.'),
          L('For certain post-battle behavior, use the Report button in the top-right after a Trophy or Ranked battle.', 'За одредено однесување после меч, користете го копчето Report горе десно после Trophy или Ranked меч.'),
          L('Select the player and choose the reason that best matches the behavior, such as Grief Play where applicable.', 'Изберете го играчот и изберете ја причината што најмногу одговара, како Grief Play каде што важи.'),
          L('If the issue is inside a Club, report the relevant Club chat/content or leave the Club.', 'Ако проблемот е во клуб, пријавете го релевантниот Club чет/содржина или напуштете го клубот.'),
          L('If the child is still uncomfortable, stop the interaction and tell a trusted adult.', 'Ако детето сè уште е непријатно, прекинете ја интеракцијата и кажете му на доверлив возрасен.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The behavior can be reported through the appropriate channel and the child has a clear way to disengage.', 'Однесувањето може да се пријави преку соодветниот канал и детето има јасен начин да се повлече.'),
        ],
      },
    ],
  },
  'bs-uc-03': {
    id: 'bs-uc-03',
    track: 'brawlstars',
    title: L('Repeated Friend Requests / Unwanted Connections', 'Повторливи барања за пријателство / несакани врски'),
    tags: [L('Friends', 'Пријатели'), L('Social', 'Социјално')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('An unfamiliar player repeatedly tries to become connected with the child, including through team play or friend requests after a match.', 'Непознат играч постојано се обидува да се поврзе со детето, вклучувајќи преку тимска игра или барања за пријателство после меч.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Repeated connection attempts can increase the amount of access an unknown player has to the child\'s social gaming environment.', 'Повторливите обиди за поврзување можат да го зголемат пристапот што непознат играч го има до социјалната средина на детето во играта.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Review the child\'s current friends/social list.', 'Прегледајте ја тековната листа пријатели/социјални врски на детето.'),
          L('Identify the unfamiliar player and open their profile where possible.', 'Идентификувајте го непознатиот играч и отворете го неговиот профил каде што е можно.'),
          L('Remove the connection if the current interface provides that option.', 'Отстранете ја врската ако тековниот интерфејс ја нуди таа опција.'),
          L('If the behavior is inappropriate or persistent, use Report.', 'Ако однесувањето е несоодветно или упорно, користете Report.'),
          L('Review the game\'s social settings for friend requests and who can contact the child.', 'Прегледајте ги социјалните поставки за барања за пријателство и кој може да го контактира детето.'),
          L('If the child is a Young Player, verify that the account\'s age is correct so Supercell\'s age-appropriate protections apply.', 'Ако детето е Young Player, потврдете дека возраста на сметката е точна за да важат заштитите на Supercell според возраст.'),
          L('Explain that a player being friendly in a match does not mean the child needs to accept a connection.', 'Објаснете дека пријателско однесување во меч не значи дека детето мора да прифати врска.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can reduce unwanted connections and teach the child to distinguish between playing with someone and trusting them.', 'Родителот може да ги намали несаканите врски и да го научи детето да прави разлика меѓу играње со некого и доверба.'),
        ],
      },
    ],
  },
  'bs-uc-04': {
    id: 'bs-uc-04',
    track: 'brawlstars',
    title: L('Inappropriate Club / Unknown Club Members', 'Несоодветен клуб / непознати членови'),
    tags: [L('Clubs', 'Клубови'), L('Family-Friendly', 'Family-Friendly')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child joins a Club where they do not know most members and encounters behavior, language, or conversations that the parent considers inappropriate.', 'Детето се приклучува на клуб каде не ги познава повеќето членови и наидува на однесување, јазик или разговори што родителот ги смета за несоодветни.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Clubs provide ongoing social contact and Club Chat. Open Clubs can be joined by any player, while Invite Only and Closed Clubs have more controlled entry. Family-Friendly Clubs use stronger chat filtering.', 'Клубовите даваат постојан социјален контакт и Club Chat. Во Open клубови може да влезе секој играч, додека Invite Only и Closed имаат поконтролиран влез. Family-Friendly клубовите користат посилно филтрирање на чет.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Open Brawl Stars and tap Club.', 'Отворете Brawl Stars и допрете Club.'),
          L('Open the child\'s current Club and review the Club description and members.', 'Отворете го тековниот клуб на детето и прегледајте го описот и членовите.'),
          L('Check whether the Club is Open, Invite Only, or Closed.', 'Проверете дали клубот е Open, Invite Only или Closed.'),
          L('Check whether the Club is marked Family-Friendly.', 'Проверете дали клубот е означен како Family-Friendly.'),
          L('If the environment is inappropriate, open the Club menu and choose the option to leave the Club.', 'Ако средината е несоодветна, отворете го менито на клубот и изберете опција за напуштање.'),
          L('If a specific message or player violates the rules, use Report.', 'Ако конкретна порака или играч ги крши правилата, користете Report.'),
          L('Help the child find a more appropriate Club, preferably one whose rules and membership are understood.', 'Помогнете му на детето да најде посоодветен клуб, најдобро таков чии правила и членови се познати.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child is removed from an unsuitable social environment and the parent understands how Club type and Family-Friendly status affect access.', 'Детето е отстрането од несоодветна социјална средина и родителот разбира како типот на клуб и статусот Family-Friendly влијаат на пристапот.'),
        ],
      },
    ],
  },
  'bs-uc-05': {
    id: 'bs-uc-05',
    track: 'brawlstars',
    title: L('Personal Information Shared in Chat', 'Лични податоци споделени во чет'),
    tags: [L('Privacy', 'Приватност'), L('Player Name', 'Име на играч')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child tells another player their real name, school, city, age, social-media handle, phone number, or another piece of identifying information.', 'Детето му кажува на друг играч вистинско име, училиште, град, возраст, профил на социјална мрежа, телефонски број или друг идентификациски податок.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Personal information can become more sensitive when different pieces are combined. Supercell advises children not to share real names, social-media handles, locations, or other personal information.', 'Личните податоци стануваат поосетливи кога се комбинираат. Supercell советува децата да не споделуваат вистински имиња, профили на социјални мрежи, локации или други лични информации.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Ask the child exactly what type of information was shared and with whom.', 'Прашајте го детето точно каков тип информација е споделен и со кого.'),
          L('Identify the player involved and use Report if the interaction was inappropriate.', 'Идентификувајте го вклучениот играч и користете Report ако интеракцијата била несоодветна.'),
          L('Remove/block the contact where the current social controls allow it.', 'Отстранете/блокирајте го контактот каде што тековните социјални контроли дозволуваат.'),
          L('Review the child\'s Club/team communication environment.', 'Прегледајте ја клубската/тимската комуникациска средина на детето.'),
          L('If the information was highly sensitive, consider changing exposed account/profile information where possible.', 'Ако информацијата била многу осетлива, разгледајте промена на изложени податоци на сметката/профилот каде што е можно.'),
          L('Review the child\'s Player Name and make sure it does not reveal their real identity.', 'Прегледајте го Player Name на детето и осигурајте се дека не ја открива вистинската идентичност.'),
          L('Explain which information should stay private and why.', 'Објаснете кои информации треба да останат приватни и зошто.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The immediate contact is addressed and the child learns what information should not be shared with other players.', 'Непосредниот контакт е адресиран и детето учи кои информации не треба да ги споделува со други играчи.'),
        ],
      },
    ],
  },
  'bs-uc-06': {
    id: 'bs-uc-06',
    track: 'brawlstars',
    title: L('Moving Chat Outside Brawl Stars', 'Преместување на четот надвор од Brawl Stars'),
    tags: [L('Off-platform', 'Надвор од платформа'), L('Privacy', 'Приватност')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A player the child met in Brawl Stars asks them to continue talking through another social network, messaging app, or another gaming service.', 'Играч што детето го запознало во Brawl Stars бара да продолжат да зборуваат преку друга социјална мрежа, апликација за пораки или друга игра.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Moving the conversation outside Brawl Stars may remove some of the game\'s reporting and filtering mechanisms and makes it harder for the parent to understand who the child is communicating with.', 'Преместувањето на разговорот надвор од Brawl Stars може да ги отстрани некои механизми за пријавување и филтрирање и му отежнува на родителот да разбере со кого комуницира детето.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Ask the child what the player requested and whether any contact information was already exchanged.', 'Прашајте го детето што побарал играчот и дали веќе биле разменети контакт-податоци.'),
          L('Identify the Brawl Stars player involved.', 'Идентификувајте го вклучениот играч од Brawl Stars.'),
          L('Report the interaction if it violates Supercell\'s rules.', 'Пријавете ја интеракцијата ако ги крши правилата на Supercell.'),
          L('Remove the contact or leave the relevant Club/team if appropriate.', 'Отстранете го контактот или напуштете го релевантниот клуб/тим ако е соодветно.'),
          L('Do not continue the conversation on the external service as part of the response.', 'Не продолжувајте го разговорот на надворешната услуга како дел од реакцијата.'),
          L('Establish a family rule that children do not move conversations with unknown players to another service without adult awareness.', 'Поставете семејно правило дека децата не ги преместуваат разговорите со непознати играчи на друга услуга без свесност на возрасен.'),
          L('If the child already shared sensitive information, review the child\'s accounts and privacy settings.', 'Ако детето веќе споделило осетливи информации, прегледајте ги сметките и поставките за приватност.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child understands that moving an interaction outside the game can be a warning sign and knows to involve a trusted adult.', 'Детето разбира дека преместувањето на интеракција надвор од играта може да биде знак за предупредување и знае да вклучи доверлив возрасен.'),
        ],
      },
    ],
  },
  'bs-uc-07': {
    id: 'bs-uc-07',
    track: 'brawlstars',
    title: L('Voice / Live Communication Concern', 'Загриженост за глас / жива комуникација'),
    tags: [L('Voice', 'Глас'), L('Device', 'Уред')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent hears the child communicating with other players and wants to understand what live communication is possible through Brawl Stars and the device.', 'Родител слуша дека детето комуницира со други играчи и сака да разбере каква жива комуникација е можна преку Brawl Stars и уредот.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Brawl Stars\' main in-game social communication includes chat and Quick Chat, while voice communication may also occur through device/platform or other communication services. Parents should identify the actual communication route before changing controls.', 'Главната социјална комуникација во Brawl Stars вклучува чет и Quick Chat, додека гласовна комуникација може да се случува и преку уредот/платформата или други услуги. Родителите треба да го идентификуваат вистинскиот канал пред да ги сменат контролите.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Ask the child how they are communicating: Club Chat, team communication, device voice chat, or another application.', 'Прашајте го детето како комуницира: Club Chat, тимска комуникација, гласовен чет на уредот или друга апликација.'),
          L('Review Brawl Stars Settings and the social/chat options available on the current account.', 'Прегледајте ги Settings во Brawl Stars и социјалните/чет опции достапни на тековната сметка.'),
          L('If voice communication is provided by the device or platform, open the device\'s parental/privacy settings.', 'Ако гласовната комуникација ја дава уредот или платформата, отворете ги родителските/приватносните поставки на уредот.'),
          L('Restrict communication to known contacts where the platform offers that option.', 'Ограничете ја комуникацијата на познати контакти каде што платформата ја нуди таа опција.'),
          L('If the child is using another communication application, review that application\'s parental controls separately.', 'Ако детето користи друга апликација за комуникација, прегледајте ги нејзините родителски контроли одделно.'),
          L('Teach the child not to share personal information through voice communication.', 'Научете го детето да не споделува лични податоци преку гласовна комуникација.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent identifies which service actually provides the voice channel and applies controls at the correct level.', 'Родителот идентификува која услуга навистина го дава гласовниот канал и ги поставува контролите на правилното ниво.'),
        ],
      },
    ],
  },
  'bs-uc-08': {
    id: 'bs-uc-08',
    track: 'brawlstars',
    title: L('Suspicious Offer / Free Gems or Items', 'Сомнителна понуда / бесплатни скапоцени камења'),
    tags: [L('Scams', 'Измами'), L('Supercell ID', 'Supercell ID')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A player offers the child free Gems, Brawlers, skins, rewards, or other benefits in exchange for clicking a link, sharing an account code, or providing personal information.', 'Играч му нуди на детето бесплатни скапоцени камења, бролери, скинови, награди или други придобивки во замена за кликање линк, споделување код на сметка или лични податоци.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Children may be targeted with attractive rewards. Sharing account credentials or verification codes can put the Supercell ID account at risk.', 'Децата може да бидат цел со привлечни награди. Споделувањето на податоци за најава или кодови за потврда ја става Supercell ID сметката во ризик.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Tell the child not to click suspicious links or provide passwords or verification codes.', 'Кажете му на детето да не клика сомнителни линкови и да не дава лозинки или кодови за потврда.'),
          L('Identify the player and save safe evidence if necessary.', 'Идентификувајте го играчот и зачувајте безбеден доказ ако треба.'),
          L('Report the player or message using the available in-game reporting option.', 'Пријавете го играчот или пораката преку достапната опција за пријавување во игра.'),
          L('Remove/block the contact where available.', 'Отстранете/блокирајте го контактот каде што е достапно.'),
          L('If the child shared a Supercell ID verification code or account credentials, immediately secure the account.', 'Ако детето споделило код за потврда на Supercell ID или податоци за сметка, веднаш обезбедете ја сметката.'),
          L('Review Supercell ID and account-security settings.', 'Прегледајте ги поставките на Supercell ID и безбедноста на сметката.'),
          L('Explain that other players should never need the child\'s login or verification code to give them an in-game reward.', 'Објаснете дека други играчи никогаш не треба да ја имаат најавата или кодот за потврда на детето за да му дадат награда во игра.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The suspicious interaction is stopped and the parent can secure the account if information was already disclosed.', 'Сомнителната интеракција е запрена и родителот може да ја обезбеди сметката ако веќе биле откриени информации.'),
        ],
      },
    ],
  },
  'bs-uc-09': {
    id: 'bs-uc-09',
    track: 'brawlstars',
    title: L('Account Compromise / Lost Supercell ID', 'Компромитирана сметка / изгубен Supercell ID'),
    tags: [L('Supercell ID', 'Supercell ID'), L('Recovery', 'Враќање')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The parent suspects that someone has obtained access to the child\'s Brawl Stars/Supercell ID account or the child can no longer access the account.', 'Родителот се сомнева дека некој добил пристап до Brawl Stars/Supercell ID сметката на детето или детето повеќе не може да пристапи до сметката.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('A compromised account can result in loss of game progress or unauthorized access. Supercell ID is the main account-recovery mechanism for Brawl Stars.', 'Компромитирана сметка може да значи изгубен напредок или неовластен пристап. Supercell ID е главниот механизам за враќање на сметка во Brawl Stars.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Stop sharing any additional verification codes.', 'Престанете да споделувате дополнителни кодови за потврда.'),
          L('If the account is still accessible, open Settings → Supercell ID.', 'Ако сметката сè уште е достапна, отворете Settings → Supercell ID.'),
          L('Review the connected email/account information.', 'Прегледајте ја поврзаната е-пошта/информации за сметка.'),
          L('If Account Protection is available for the account, review its status and recovery options.', 'Ако Account Protection е достапна за сметката, прегледајте го статусот и опциите за враќање.'),
          L('If the account is a Young Player account and Account Protection is unavailable, make sure the trusted adult controls the Supercell ID email.', 'Ако сметката е Young Player и Account Protection не е достапна, осигурајте се дека доверливиот возрасен ја контролира е-поштата на Supercell ID.'),
          L('If access is lost, open Settings → Help & Support and follow Supercell\'s account-recovery/support process.', 'Ако пристапот е изгубен, отворете Settings → Help & Support и следете го процесот на Supercell за враќање/поддршка.'),
          L('Provide the Player ID and relevant information when contacting support.', 'Дајте го Player ID и релевантните информации кога контактирате поддршка.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent secures the Supercell ID account or begins the official recovery process without relying on another player.', 'Родителот ја обезбедува Supercell ID сметката или го започнува официјалниот процес за враќање без да се потпира на друг играч.'),
        ],
      },
    ],
  },
  'bs-uc-10': {
    id: 'bs-uc-10',
    track: 'brawlstars',
    title: L('Unknown Team / Team Code', 'Непознат тим / тимски код'),
    tags: [L('Team Code', 'Тимски код'), L('Quick Join', 'Quick Join')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child joins a team using a Team Code, QR Code, link, or Quick Join and ends up playing with people they do not know.', 'Детето се приклучува на тим преку Team Code, QR код, линк или Quick Join и завршува со играње со луѓе што не ги познава.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Supercell allows players to use Team Codes, QR Codes, and links to join people outside their existing friend list or Club. Teammates can then use Quick Chat and send friend requests.', 'Supercell дозволува играчи да користат Team Codes, QR кодови и линкови за да се приклучат кај луѓе надвор од постојната листа пријатели или клуб. Соиграчите потоа можат да користат Quick Chat и да испраќаат барања за пријателство.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Ask the child how they joined the team.', 'Прашајте го детето како се приклучило на тимот.'),
          L('Open Team Up from the main game screen.', 'Отворете Team Up од главниот екран на играта.'),
          L('Explain that Team Codes, QR Codes, and links can allow people outside the child\'s existing network to join.', 'Објаснете дека Team Codes, QR кодови и линкови можат да им дозволат на луѓе надвор од мрежата на детето да се приклучат.'),
          L('Teach the child not to post a team code or QR code publicly.', 'Научете го детето да не објавува тимски код или QR код јавно.'),
          L('If an unwanted player joins, leave the team.', 'Ако се приклучи несакан играч, напуштете го тимот.'),
          L('If the player behaves inappropriately, use the relevant Report option.', 'Ако играчот се однесува несоодветно, користете ја релевантната опција Report.'),
          L('Review friend requests afterward and remove unwanted connections.', 'После тоа прегледајте ги барањата за пријателство и отстранете несакани врски.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child understands that Team Codes and Quick Join can introduce unknown players and knows how to leave the team.', 'Детето разбира дека Team Codes и Quick Join можат да внесат непознати играчи и знае како да го напушти тимот.'),
        ],
      },
    ],
  },
  'bs-uc-11': {
    id: 'bs-uc-11',
    track: 'brawlstars',
    title: L('Unwanted Pins / Toxic Communication', 'Несакани пинови / токсична комуникација'),
    tags: [L('Pins', 'Пинови'), L('Mute', 'Занемување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child is repeatedly receiving unwanted Pins or Quick Chat messages from another player during matches.', 'Детето постојано добива несакани пинови или Quick Chat пораки од друг играч за време на мечеви.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Pins are visual communication tools and can be used repeatedly during battles. They may be distracting or upsetting even though they are not ordinary text messages.', 'Пиновите се визуелни алатки за комуникација и можат да се користат постојано во битки. Можат да одвлекуваат или да вознемируваат иако не се обични текстуални пораки.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('During a battle, open the Pin control.', 'За време на битка отворете ја контролата за Pin.'),
          L('Use the mute option where available to stop seeing Pins.', 'Користете ја опцијата за занемување каде што е достапна за да престанете да ги гледате пиновите.'),
          L('Explain to the child that muting Pins is different from reporting a player.', 'Објаснете му на детето дека занемувањето пинови е различно од пријавување играч.'),
          L('If the behavior is part of broader disruptive behavior, use the appropriate Report option after the battle.', 'Ако однесувањето е дел од пошироко вознемирување, користете ја соодветната опција Report после битката.'),
          L('If the child is repeatedly uncomfortable, leave the team/game and tell a trusted adult.', 'Ако детето постојано е непријатно, напуштете го тимот/играта и кажете му на доверлив возрасен.'),
          L('Review Quick Chat and Pin settings if the current version provides additional controls.', 'Прегледајте ги поставките за Quick Chat и Pin ако тековната верзија нуди дополнителни контроли.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child can immediately reduce unwanted visual communication and knows when to use reporting instead.', 'Детето може веднаш да ја намали несаканата визуелна комуникација и знае кога да користи пријавување наместо тоа.'),
        ],
      },
    ],
  },
  'bs-uc-12': {
    id: 'bs-uc-12',
    track: 'brawlstars',
    title: L('Grief Play / Sabotage / Quitting', 'Grief Play / саботажа / напуштање'),
    tags: [L('Grief Play', 'Grief Play'), L('Report', 'Пријавување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A child reports that teammates intentionally stand still, sabotage the match, give up, or otherwise ruin team games.', 'Дете кажува дека соиграчи намерно стојат, го саботираат мечот, се откажуваат или инаку ги уништуваат тимските игри.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Supercell distinguishes disruptive behavior such as grief play from ordinary poor performance. Repeated reports can affect a player\'s Reputation, and Ranked games have a separate Ranked Reputation system.', 'Supercell прави разлика меѓу вознемирувачко однесување како grief play и обична слаба игра. Повторливите пријави можат да влијаат на Reputation на играчот, а Ranked игрите имаат посебен систем Ranked Reputation.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('After the Trophy or Ranked battle, look for the Report button in the top-right.', 'После Trophy или Ranked битка, побарајте го копчето Report горе десно.'),
          L('Select the disruptive player.', 'Изберете го вознемирувачкиот играч.'),
          L('Choose the relevant report reason, such as Grief Play when the behavior matches the description.', 'Изберете ја релевантната причина, како Grief Play кога однесувањето одговара на описот.'),
          L('Submit only a genuine report.', 'Поднесете само вистинска пријава.'),
          L('Explain to the child that reporting should not be used simply because another player played badly.', 'Објаснете му на детето дека пријавувањето не треба да се користи само затоа што друг играч играл лошо.'),
          L('If the child is repeatedly matched with disruptive players, review the Battle Log and discuss whether the behavior is isolated or repeated.', 'Ако детето постојано се совпаѓа со вознемирувачки играчи, прегледајте го Battle Log и разговарајте дали однесувањето е изолирано или повторено.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child understands the difference between poor gameplay and reportable disruptive behavior and can use the reporting system appropriately.', 'Детето ја разбира разликата меѓу слаба игра и пријавливо вознемирувачко однесување и може соодветно да го користи системот за пријавување.'),
        ],
      },
    ],
  },
  'bs-uc-13': {
    id: 'bs-uc-13',
    track: 'brawlstars',
    title: L('Unauthorized Purchase / In-App Spending', 'Неовластено купување / трошење во апликација'),
    tags: [L('Purchases', 'Купувања'), L('App store', 'Продавница')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The parent discovers that the child has spent money on Brawl Stars purchases without permission or is asking to make frequent purchases.', 'Родителот открива дека детето потрошило пари на купувања во Brawl Stars без дозвола или бара чести купувања.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Brawl Stars contains optional in-app purchases. Supercell advises parents to review or disable purchase settings on the child\'s device rather than relying only on the game.', 'Brawl Stars содржи изборни купувања во апликација. Supercell советува родителите да ги прегледаат или исклучат поставките за купување на уредот на детето наместо да се потпираат само на играта.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Do not make another purchase simply to test the situation.', 'Не правете друго купување само за да ја тестирате ситуацијата.'),
          L('Identify whether the device is iPhone/iPad or Android.', 'Идентификувајте дали уредот е iPhone/iPad или Android.'),
          L('On iPhone/iPad, open the device\'s Screen Time/App Store purchase settings and review in-app purchase permissions.', 'На iPhone/iPad отворете ги поставките Screen Time/App Store за купување и прегледајте ги дозволите за купувања во апликација.'),
          L('On Android, review Google Play/Family Link purchase approval settings.', 'На Android прегледајте ги поставките за одобрување купувања на Google Play/Family Link.'),
          L('Make sure the child cannot freely use the parent\'s payment method.', 'Осигурајте се дека детето не може слободно да го користи начинот на плаќање на родителот.'),
          L('Review the relevant Apple/Google purchase history if an unauthorized purchase occurred.', 'Прегледајте ја релевантната историја на купувања на Apple/Google ако се случило неовластено купување.'),
          L('Contact the platform\'s support/refund process if necessary.', 'Контактирајте ја поддршката/процесот за поврат на платформата ако треба.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent adds a device-level purchase control and understands that payment processing is handled by the app-store platform.', 'Родителот додава контрола за купување на ниво на уред и разбира дека плаќањето го обработува платформата на продавницата.'),
        ],
      },
    ],
  },
  'bs-uc-14': {
    id: 'bs-uc-14',
    track: 'brawlstars',
    title: L('Child Doesn\'t Know How to Report', 'Детето не знае како да пријави'),
    tags: [L('Report', 'Пријавување'), L('Help & Support', 'Help & Support')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The child encounters inappropriate chat, a disruptive player, an offensive Club name, or another issue but does not know how to report it.', 'Детето наидува на несоодветен чет, вознемирувачки играч, навредливо име на клуб или друг проблем, но не знае како да пријави.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Reporting only helps when children know where the tool is and when to use it. Supercell provides in-game reporting and Help & Support routes.', 'Пријавувањето помага само кога децата знаат каде е алатката и кога да ја користат. Supercell нуди пријавување во игра и патишта Help & Support.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Open the relevant Brawl Stars chat or social area.', 'Отворете го релевантниот чет или социјален дел во Brawl Stars.'),
          L('Find the message and tap it.', 'Најдете ја пораката и допрете ја.'),
          L('Select Report when the option is available.', 'Изберете Report кога опцијата е достапна.'),
          L('For a disruptive player or Club item, open the relevant player/Club page and look for Report.', 'За вознемирувачки играч или ставка на клуб, отворете ја релевантната страница на играч/клуб и побарајте Report.'),
          L('After a Trophy or Ranked battle, use the Report button in the top-right when available.', 'После Trophy или Ranked битка користете го копчето Report горе десно кога е достапно.'),
          L('If no report button exists for the issue, open Settings → Help & Support.', 'Ако нема копче за пријава за проблемот, отворете Settings → Help & Support.'),
          L('Explain to the child that reports should be genuine and that they can tell a trusted adult first.', 'Објаснете му на детето дека пријавите треба да бидат вистински и дека прво може да каже на доверлив возрасен.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child knows several ways to report an issue and understands when to use Help & Support.', 'Детето знае неколку начини да пријави проблем и разбира кога да користи Help & Support.'),
        ],
      },
    ],
  },
  'bs-uc-15': {
    id: 'bs-uc-15',
    track: 'brawlstars',
    title: L('Screen Time / Too Much Playing', 'Време пред екран / премногу играње'),
    tags: [L('Screen time', 'Време пред екран'), L('Device', 'Уред')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent notices that the child spends a large amount of time playing Brawl Stars and wants to establish a predictable daily limit.', 'Родител забележува дека детето поминува многу време играјќи Brawl Stars и сака да воспостави предвидлив дневен лимит.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Supercell\'s parent guidance recommends using device-level controls for playtime rather than relying only on Brawl Stars. The exact controls therefore depend on whether the child uses iOS or Android.', 'Упатството на Supercell за родители препорачува контроли на ниво на уред за време на игра, а не само во Brawl Stars. Точните контроли затоа зависат од тоа дали детето користи iOS или Android.'),
        ],
      },
      {
        h: L('Step-by-step solution in Brawl Stars', 'Чекор по чекор во Brawl Stars'),
        ol: [
          L('Identify the device the child uses to play Brawl Stars.', 'Идентификувајте го уредот на кој детето игра Brawl Stars.'),
          L('On iPhone/iPad, open Settings → Screen Time and use App Limits for Brawl Stars or the relevant category.', 'На iPhone/iPad отворете Settings → Screen Time и користете App Limits за Brawl Stars или релевантната категорија.'),
          L('On Android, use Google Family Link to select the child and configure the app/game time available for Brawl Stars.', 'На Android користете Google Family Link за да го изберете детето и да го поставите достапното време за апликација/игра за Brawl Stars.'),
          L('Review the purchase controls at the same time.', 'Прегледајте ги истовремено и контролите за купување.'),
          L('Explain the daily limit to the child and agree on when breaks and other activities take place.', 'Објаснете го дневниот лимит на детето и договорете кога има паузи и други активности.'),
          L('Check any additional device on which Brawl Stars is installed and apply the family rules there too.', 'Проверете секој дополнителен уред каде што е инсталиран Brawl Stars и применете ги семејните правила и таму.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent has a technical time limit in addition to the family\'s agreed rules for gaming.', 'Родителот има технички лимит на време покрај договорените семејни правила за играње.'),
        ],
      },
    ],
  }
}
