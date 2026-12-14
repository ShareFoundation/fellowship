var ROBLOX_PROBLEM_IDS = ['rb-uc-01', 'rb-uc-02', 'rb-uc-03', 'rb-uc-04', 'rb-uc-05', 'rb-uc-06', 'rb-uc-07', 'rb-uc-08', 'rb-uc-09', 'rb-uc-10', 'rb-uc-11', 'rb-uc-12', 'rb-uc-13', 'rb-uc-14', 'rb-uc-15']

var ROBLOX_PROBLEM_CASES = {
  'rb-uc-01': {
    id: 'rb-uc-01',
    track: 'roblox',
    title: L('Stranger Chat', 'Чет со непознати'),
    tags: [L('Communication', 'Комуникација'), L('Strangers', 'Непознати'), L('Blocking', 'Блокирање')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that their child is regularly chatting with people they do not know while playing Roblox. The child says they are just other players, but the parent wants to prevent strangers from contacting them.', 'Родител открива дека детето редовно четува со луѓе што не ги познава додека игра Roblox. Детето вели дека тоа се само други играчи, но родителот сака да спречи непознати да стапуваат во контакт.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Unknown users may attempt to build relationships with children, obtain personal information, or move conversations to other platforms.', 'Непознати корисници може да се обидат да градат односи со деца, да добијат лични податоци или да ги преместат разговорите на други платформи.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Log in to the parent\'s Roblox account.', 'Најавете се на Roblox сметката на родителот.'),
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Communication.', 'Отворете Settings You Manage → Communication.'),
          L('Review the available Game Chat / Friends Chat / Direct Chat controls and restrict communication according to the child\'s age and needs.', 'Прегледајте ги контролите за Game Chat / Friends Chat / Direct Chat и ограничете ја комуникацијата според возраста и потребите на детето.'),
          L('If there is a specific concerning user, block that user from the child\'s connections/profile.', 'Ако има конкретен загрижувачки корисник, блокирајте го од врските/профилот на детето.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can reduce who is able to communicate with the child and prevent a specific unwanted user from continuing contact.', 'Родителот може да намали кој може да комуницира со детето и да спречи конкретен несакан корисник да продолжи со контакт.'),
        ],
      },
    ],
  },
  'rb-uc-02': {
    id: 'rb-uc-02',
    track: 'roblox',
    title: L('Cyberbullying', 'Сајбермачење'),
    tags: [L('Block', 'Блокирање'), L('Report', 'Пријавување'), L('Moderation', 'Модерација')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A child reports that another player repeatedly insults, humiliates, or targets them during Roblox games.', 'Детето кажува дека друг играч постојано го навредува, понижува или го таргетира за време на игри на Roblox.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Repeated harassment can make the child feel unsafe and may escalate into continued unwanted contact.', 'Повторливото вознемирување може да го направи детето несигурно и да прерасне во постојан несакан контакт.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Identify the username of the player.', 'Идентификувајте го корисничкото име на играчот.'),
          L('Open the player\'s profile.', 'Отворете го профилот на играчот.'),
          L('Select the three dots (…).', 'Изберете ги трите точки (…).'),
          L('Select Block User and confirm.', 'Изберете Block User и потврдете.'),
          L('If the behavior violates Roblox rules, use Report / Report Abuse and report the specific behavior.', 'Ако однесувањето ги крши правилата на Roblox, користете Report / Report Abuse и пријавете го конкретното однесување.'),
          L('Alternatively, use the player list/leaderboard inside the experience to mute, block, or report the player.', 'Алтернативно, користете ја листата играчи во искуството за да го занемите, блокирате или пријавите играчот.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The blocked player cannot directly contact the child, while reporting creates a platform-level record for review.', 'Блокираниот играч не може директно да контактира со детето, а пријавата создава запис на платформата за преглед.'),
        ],
      },
    ],
  },
  'rb-uc-03': {
    id: 'rb-uc-03',
    track: 'roblox',
    title: L('Repeated Friend Requests', 'Повторливи барања за пријателство'),
    tags: [L('Connections', 'Врски'), L('Blocking', 'Блокирање'), L('Unwanted contact', 'Несакан контакт')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('An unknown player repeatedly sends friend requests to the child. The child accepts the request because they believe the person simply wants to play together.', 'Непознат играч постојано праќа барања за пријателство. Детето го прифаќа барањето затоа што мисли дека лицето само сака да игра заедно.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('A friend request can become the starting point for ongoing communication between a child and an unknown person.', 'Барањето за пријателство може да стане почеток на постојана комуникација меѓу дете и непознато лице.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Connections → Manage.', 'Отворете Connections → Manage.'),
          L('Find the person in the child\'s connections.', 'Најдете го лицето во врските на детето.'),
          L('Select the three dots (…) next to their name.', 'Изберете ги трите точки (…) покрај името.'),
          L('Select Block and confirm.', 'Изберете Block и потврдете.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can remove/block the unwanted connection and review the child\'s wider network.', 'Родителот може да ја отстрани/блокира несаканата врска и да ја прегледа пошироката мрежа на детето.'),
        ],
      },
    ],
  },
  'rb-uc-04': {
    id: 'rb-uc-04',
    track: 'roblox',
    title: L('Private Communication', 'Приватна комуникација'),
    tags: [L('Direct Chat', 'Direct Chat'), L('Friends Chat', 'Friends Chat'), L('Parental controls', 'Родителска контрола')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that their child is having private conversations with another Roblox user and does not know who the person is or what is being discussed.', 'Родител открива дека детето има приватни разговори со друг корисник на Roblox и не знае кој е тоа лице ниту што се разговара.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Private communication can make it harder for adults to recognize inappropriate contact, manipulation, or requests for personal information.', 'Приватната комуникација им отежнува на возрасните да препознаат несоодветен контакт, манипулација или барања за лични податоци.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Communication.', 'Отворете Settings You Manage → Communication.'),
          L('Review Direct Chat and Friends Chat controls.', 'Прегледајте ги контролите за Direct Chat и Friends Chat.'),
          L('Restrict communication if appropriate for the child\'s age and circumstances.', 'Ограничете ја комуникацијата ако тоа одговара на возраста и околностите на детето.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent understands the available communication controls and can reduce exposure to unwanted private contact.', 'Родителот ги разбира достапните контроли за комуникација и може да го намали изложувањето на несакан приватен контакт.'),
        ],
      },
    ],
  },
  'rb-uc-05': {
    id: 'rb-uc-05',
    track: 'roblox',
    title: L('Voice Chat', 'Гласовен чет'),
    tags: [L('Voice Chat', 'Гласовен чет'), L('Age eligibility', 'Возрасна подобност'), L('Communication', 'Комуникација')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent hears their child communicating with other players through Roblox Voice Chat and wants to understand and control the feature.', 'Родител слуша дека детето комуницира со други играчи преку Roblox Voice Chat и сака да ја разбере и контролира функцијата.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Voice communication can make interactions more personal and immediate and can be harder for parents to monitor than visible text.', 'Гласовната комуникација ги прави интеракциите полични и подиректни и потешко се следи од видлив текст.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Check whether the child is eligible for Voice Chat under Roblox\'s current age-check and regional requirements.', 'Проверете дали детето е подобно за Voice Chat според тековните барања на Roblox за возраст и регион.'),
          L('Open the relevant experience.', 'Отворете го соодветното искуство.'),
          L('Open the in-experience menu/settings.', 'Отворете го менито/поставките во искуството.'),
          L('Check the Voice Chat control.', 'Проверете ја контролата за Voice Chat.'),
          L('Disconnect from Voice Chat or disable it where the available controls permit.', 'Исклучете се од Voice Chat или исклучете ја функцијата каде што контролите тоа го дозволуваат.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent understands whether Voice Chat is active and can help the child disable it when appropriate.', 'Родителот разбира дали Voice Chat е активен и може да му помогне на детето да го исклучи кога треба.'),
        ],
      },
    ],
  },
  'rb-uc-06': {
    id: 'rb-uc-06',
    track: 'roblox',
    title: L('Voice Harassment', 'Вознемирување преку глас'),
    tags: [L('Mute', 'Занемување'), L('Block', 'Блокирање'), L('Voice Chat', 'Гласовен чет')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('Another player repeatedly insults or verbally harasses the child through Voice Chat.', 'Друг играч постојано го навредува или вербално го вознемирува детето преку Voice Chat.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Repeated voice harassment can make the gaming environment unsafe or distressing.', 'Повторливото гласовно вознемирување може да ја направи играта небезбедна или вознемирувачка.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Open the in-game player list/menu.', 'Отворете ја листата играчи/менито во играта.'),
          L('Find the player.', 'Најдете го играчот.'),
          L('Mute the player to immediately stop hearing them.', 'Занемете го играчот за веднаш да престанете да го слушате.'),
          L('Block the player if further direct interaction should be prevented.', 'Блокирајте го играчот ако треба да се спречи понатамошна директна интеракција.'),
          L('Use Report Abuse to report the behavior.', 'Користете Report Abuse за да го пријавите однесувањето.'),
          L('Leave the experience if the child needs to disengage immediately.', 'Излезете од искуството ако детето треба веднаш да се повлече.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child can immediately reduce the interaction and knows how to block/report serious behavior.', 'Детето може веднаш да ја намали интеракцијата и знае како да блокира/пријави сериозно однесување.'),
        ],
      },
    ],
  },
  'rb-uc-07': {
    id: 'rb-uc-07',
    track: 'roblox',
    title: L('Personal Information', 'Лични податоци'),
    tags: [L('Privacy', 'Приватност'), L('Chat', 'Чет'), L('Education', 'Едукација')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A child tells another Roblox player their real name, school, city, age, or other personal information.', 'Детето му кажува на друг играч на Roblox вистинско име, училиште, град, возраст или други лични податоци.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Information that seems harmless individually can become sensitive when combined with other information about the child.', 'Податоци што изгледаат безопасно одделно можат да станат чувствителни кога ќе се комбинираат со други информации за детето.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Identify the user who received the information.', 'Идентификувајте го корисникот што ги добил податоците.'),
          L('Block the user if appropriate.', 'Блокирајте го корисникот ако е соодветно.'),
          L('Report suspicious or inappropriate behavior.', 'Пријавете сомнително или несоодветно однесување.'),
          L('Review Settings → Parental Controls → Communication.', 'Прегледајте Settings → Parental Controls → Communication.'),
          L('Restrict communication if necessary.', 'Ограничете ја комуникацијата ако е потребно.'),
          L('Discuss with the child what personal information should remain private.', 'Разговарајте со детето кои лични податоци треба да останат приватни.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent addresses both the immediate contact and the underlying privacy-awareness issue.', 'Родителот го решава и непосредниот контакт и основниот проблем со свесноста за приватност.'),
        ],
      },
    ],
  },
  'rb-uc-08': {
    id: 'rb-uc-08',
    track: 'roblox',
    title: L('Moving the Conversation Outside Roblox', 'Преместување на разговорот надвор од Roblox'),
    tags: [L('Off-platform contact', 'Контакт надвор од платформата'), L('Privacy', 'Приватност'), L('Block / Report', 'Блокирање / пријавување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A person the child met in Roblox asks them to continue talking through another messaging or social media application.', 'Лице што детето го запознало на Roblox бара разговорот да продолжи преку друга апликација за пораки или социјална мрежа.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Moving communication outside Roblox can remove some of the platform\'s built-in safety, filtering, and reporting mechanisms.', 'Преместувањето на комуникацијата надвор од Roblox ги отстранува дел од вградените механизми за безбедност, филтрирање и пријавување.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Ask the child what was requested and whether information has already been exchanged.', 'Прашајте го детето што било побарано и дали веќе се разменети податоци.'),
          L('Identify the Roblox account.', 'Идентификувајте ја сметката на Roblox.'),
          L('Block the user through their profile or connections.', 'Блокирајте го корисникот преку профилот или врските.'),
          L('Report the user if appropriate.', 'Пријавете го корисникот ако е соодветно.'),
          L('Review the child\'s communication controls under Parental Controls → Communication.', 'Прегледајте ги контролите за комуникација под Parental Controls → Communication.'),
          L('Establish a family rule that children do not move conversations with unknown players to other platforms without adult awareness.', 'Договорете семејно правило дека децата не ги преместуваат разговорите со непознати играчи на други платформи без знаење на возрасен.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child and parent recognize off-platform migration as a potential warning sign and know how to respond.', 'Детето и родителот го препознаваат преместувањето надвор од платформата како предупредувачки знак и знаат како да реагираат.'),
        ],
      },
    ],
  },
  'rb-uc-09': {
    id: 'rb-uc-09',
    track: 'roblox',
    title: L('Inappropriate Game', 'Несоодветна игра'),
    tags: [L('Content Maturity', 'Зрелост на содржина'), L('Parental controls', 'Родителска контрола'), L('User-generated content', 'Содржина од корисници')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that their child is accessing a Roblox experience containing content they consider unsuitable for the child\'s age.', 'Родител открива дека детето пристапува до Roblox искуство со содржина што ја смета за несоодветна за возраста на детето.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Roblox contains a large amount of user-generated content and individual experiences can differ significantly.', 'Roblox содржи голема количина содржина од корисници и одделните искуства можат многу да се разликуваат.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Content Restrictions.', 'Отворете Settings You Manage → Content Restrictions.'),
          L('Select Content Maturity.', 'Изберете Content Maturity.'),
          L('Adjust the content maturity level to the appropriate setting.', 'Поставете го нивото на зрелост на содржината на соодветната поставка.'),
          L('Test whether the restriction changes which experiences are available to the child.', 'Проверете дали ограничувањето ги менува искуствата што му се достапни на детето.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent establishes a content boundary appropriate to the child\'s age and can verify the effect.', 'Родителот поставува граница за содржина соодветна на возраста на детето и може да го провери ефектот.'),
        ],
      },
    ],
  },
  'rb-uc-10': {
    id: 'rb-uc-10',
    track: 'roblox',
    title: L('Blocking a Specific Experience', 'Блокирање конкретна игра'),
    tags: [L('Blocked Games', 'Блокирани игри'), L('Content restrictions', 'Ограничувања на содржина'), L('Verification', 'Проверка')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent does not want their child to access one particular Roblox experience and wants a technical control rather than relying only on verbal rules.', 'Родител не сака детето да пристапува до едно конкретно Roblox искуство и сака техничка контрола, а не само усни правила.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('A specific experience may present a concern even when the general content level is considered acceptable.', 'Конкретно искуство може да биде проблем дури и кога општото ниво на содржина се смета за прифатливо.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Content Restrictions.', 'Отворете Settings You Manage → Content Restrictions.'),
          L('Select Blocked Games.', 'Изберете Blocked Games.'),
          L('Select the + button.', 'Изберете го копчето +.'),
          L('Search for the experience.', 'Пребарајте го искуството.'),
          L('Select Block and confirm.', 'Изберете Block и потврдете.'),
          L('Test access again, including after restarting/returning to the experience.', 'Повторно проверете го пристапот, вклучувајќи и после рестарт/враќање во искуството.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can technically restrict access to the selected experience and verify the effect.', 'Родителот може технички да го ограничи пристапот до избраното искуство и да го провери ефектот.'),
        ],
      },
    ],
  },
  'rb-uc-11': {
    id: 'rb-uc-11',
    track: 'roblox',
    title: L('Excessive Screen Time', 'Премногу време пред екран'),
    tags: [L('Screen Time', 'Време пред екран'), L('Daily Limit', 'Дневен лимит'), L('Usage', 'Употреба')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent notices that the child spends several hours a day on Roblox and wants a technical way to establish a daily limit.', 'Родител забележува дека детето поминува неколку часа дневно на Roblox и сака технички начин да постави дневен лимит.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('This is a parental-control scenario that tests whether Roblox provides practical tools for managing children\'s use.', 'Ова е сценарио за родителска контрола што проверува дали Roblox нуди практични алатки за управување со користењето кај деца.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Screen Time.', 'Отворете Screen Time.'),
          L('Select Manage.', 'Изберете Manage.'),
          L('Select Screen Time Limit.', 'Изберете Screen Time Limit.'),
          L('Choose the desired Daily Limit.', 'Изберете го саканиот Daily Limit.'),
          L('Afterward, use Screen Time → Top Experiences to review the child\'s recent usage where available.', 'Потоа користете Screen Time → Top Experiences за да ја прегледате скорешната употреба каде што е достапно.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can establish a predictable daily limit and better understand how Roblox is being used.', 'Родителот може да постави предвидлив дневен лимит и подобро да разбере како се користи Roblox.'),
        ],
      },
    ],
  },
  'rb-uc-12': {
    id: 'rb-uc-12',
    track: 'roblox',
    title: L('Unauthorized Robux Purchase', 'Неовластено купување Robux'),
    tags: [L('Spending Restrictions', 'Ограничувања на трошење'), L('Robux', 'Robux'), L('Monthly limit', 'Месечен лимит')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A parent discovers that the child has spent money purchasing Robux without permission.', 'Родител открива дека детето потрошило пари за купување Robux без дозвола.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Children may not fully understand that virtual currency represents real financial transactions.', 'Децата може да не разберат целосно дека виртуелната валута претставува вистински финансиски трансакции.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Log in to the parent\'s account with parent privileges.', 'Најавете се на сметката на родителот со родителски привилегии.'),
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Spending Restrictions.', 'Отворете Settings You Manage → Spending Restrictions.'),
          L('Select Monthly Spending Limit.', 'Изберете Monthly Spending Limit.'),
          L('Enter the desired limit.', 'Внесете го саканиот лимит.'),
          L('Select Update.', 'Изберете Update.'),
          L('Review available spending notifications/monitoring controls.', 'Прегледајте ги достапните контроли за известувања и следење на трошењето.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent has a defined spending limit and better visibility into spending.', 'Родителот има дефиниран лимит на трошење и подобра видливост на трошоците.'),
        ],
      },
    ],
  },
  'rb-uc-13': {
    id: 'rb-uc-13',
    track: 'roblox',
    title: L('Unknown Users in the Child\'s Network', 'Непознати корисници во мрежата на детето'),
    tags: [L('Connections', 'Врски'), L('Network', 'Мрежа'), L('Block / Report', 'Блокирање / пријавување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('The parent discovers that the child has many Roblox connections, including users the parent does not recognize.', 'Родителот открива дека детето има многу врски на Roblox, вклучувајќи корисници што родителот не ги препознава.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('A large network of unknown contacts increases the number of people who may be able to interact with the child.', 'Голема мрежа непознати контакти го зголемува бројот на луѓе што можат да комуницираат со детето.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Go to Settings → Parental Controls.', 'Одете во Settings → Parental Controls.'),
          L('Select the child\'s account.', 'Изберете ја сметката на детето.'),
          L('Open Connections → Manage.', 'Отворете Connections → Manage.'),
          L('Review usernames and profiles.', 'Прегледајте ги корисничките имиња и профили.'),
          L('Identify unfamiliar or concerning users.', 'Идентификувајте непознати или загрижувачки корисници.'),
          L('Select … → Block or Report where appropriate.', 'Изберете … → Block или Report каде што е соодветно.'),
          L('Review communication controls after cleaning up the network.', 'Прегледајте ги контролите за комуникација откако ќе ја исчистите мрежата.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent has a clearer understanding of the child\'s online network and can reduce unnecessary exposure.', 'Родителот има појасна слика за онлајн мрежата на детето и може да го намали непотребното изложување.'),
        ],
      },
    ],
  },
  'rb-uc-14': {
    id: 'rb-uc-14',
    track: 'roblox',
    title: L('Suspicious Behaviour', 'Сомнително однесување'),
    tags: [L('Red flags', 'Црвени знамиња'), L('Suspicious contact', 'Сомнителен контакт'), L('Prevention', 'Превенција')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A player repeatedly follows the child, asks personal questions, offers Robux/items, or tries to establish a relationship. The behavior is not yet explicitly abusive, but the parent sees it as a red flag.', 'Играч постојано го следи детето, поставува лични прашања, нуди Robux/предмети или се обидува да воспостави однос. Однесувањето уште не е јасно навредливо, но родителот го гледа како црвено знаме.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Manipulative behavior can initially appear friendly or helpful and may escalate into requests for information, secrecy, or off-platform contact.', 'Манипулативното однесување на почеток може да изгледа пријателски или корисно, а потоа да прерасне во барања за податоци, тајност или контакт надвор од платформата.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Ask the child what happened.', 'Прашајте го детето што се случило.'),
          L('Identify the player\'s username.', 'Идентификувајте го корисничкото име на играчот.'),
          L('Check whether the user is a connection/friend.', 'Проверете дали корисникот е врска/пријател.'),
          L('Block the user if the parent wants to prevent further contact.', 'Блокирајте го корисникот ако родителот сака да спречи понатамошен контакт.'),
          L('Report the interaction if it violates Roblox rules.', 'Пријавете ја интеракцијата ако ги крши правилата на Roblox.'),
          L('Review Parental Controls → Communication and restrict communication if necessary.', 'Прегледајте Parental Controls → Communication и ограничете ја комуникацијата ако е потребно.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The parent can intervene early and recognize suspicious patterns before they become more serious.', 'Родителот може да интервенира рано и да препознае сомнителни обрасци пред да станат посериозни.'),
        ],
      },
    ],
  },
  'rb-uc-15': {
    id: 'rb-uc-15',
    track: 'roblox',
    title: L('Child Doesn\'t Know How to Report', 'Детето не знае како да пријави'),
    tags: [L('Mute', 'Занемување'), L('Block', 'Блокирање'), L('Report', 'Пријавување')],
    sections: [
      {
        h: L('Situation', 'Ситуација'),
        p: [
          L('A child encounters bullying, inappropriate content, harassment, or another problem but simply leaves the game because they do not know what to do.', 'Детето наидува на мачење, несоодветна содржина, вознемирување или друг проблем, но само ја напушта играта затоа што не знае што да прави.'),
        ],
      },
      {
        h: L('Why is this a problem?', 'Зошто е ова проблем?'),
        p: [
          L('Safety mechanisms are useful only if children and adults understand how and when to use them.', 'Механизмите за безбедност се корисни само ако децата и возрасните разбираат како и кога да ги користат.'),
        ],
      },
      {
        h: L('Step-by-step solution in Roblox', 'Чекор по чекор во Roblox'),
        ol: [
          L('Teach the child the difference between Mute, Block, and Report.', 'Научете го детето која е разликата меѓу Mute, Block и Report.'),
          L('Open the relevant Roblox experience.', 'Отворете го соодветното Roblox искуство.'),
          L('Open the in-experience menu.', 'Отворете го менито во искуството.'),
          L('Select Report Abuse.', 'Изберете Report Abuse.'),
          L('Report the specific player/content or behavior.', 'Пријавете го конкретниот играч/содржина или однесување.'),
          L('Block the person if necessary.', 'Блокирајте го лицето ако е потребно.'),
          L('Tell a trusted adult when the incident is serious or confusing.', 'Кажете му на доверлив возрасен кога случката е сериозна или збунувачка.'),
        ],
      },
      {
        h: L('Expected outcome', 'Очекуван исход'),
        p: [
          L('The child and parent have a clear response procedure instead of simply leaving the situation without reporting it.', 'Детето и родителот имаат јасна постапка за реакција наместо само да ја напуштат ситуацијата без пријава.'),
        ],
      },
    ],
  }
}
