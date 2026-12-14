var ROBLOX_KNOW_IDS = ['rb-kh-01', 'rb-kh-02', 'rb-kh-03', 'rb-kh-04', 'rb-kh-05', 'rb-kh-06', 'rb-kh-07', 'rb-kh-08', 'rb-kh-09', 'rb-kh-10', 'rb-kh-11', 'rb-kh-12', 'rb-kh-13', 'rb-kh-14', 'rb-kh-15']

var ROBLOX_KNOW_CASES = {
  'rb-kh-01': {
    id: 'rb-kh-01',
    track: 'roblox',
    title: L('Account Security & 2-Step Verification', 'Безбедност на сметка и потврда во два чекора'),
    tags: [L('Security', 'Безбедност'), L('2-Step Verification', 'Потврда во два чекора')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('2-Step Verification (2SV) adds an extra security step when someone tries to sign in to a Roblox account. Instead of relying only on the password, Roblox can ask for an additional verification code or method. This is useful for protecting a child’s account if the password is guessed, reused, or accidentally shared. Parents should review whether the feature is available and enabled on the account.', 'Потврдата во два чекора (2SV) додава дополнителен безбедносен чекор кога некој се обидува да се најави на Roblox сметка. Наместо само лозинка, Roblox може да побара дополнителен код или метод. Тоа штити сметка на дете ако лозинката е погодена, повторно употребена или случајно споделена. Родителите треба да проверат дали функцијата е достапна и вклучена.'),
        ],
      },
      {
        h: L('Find the setting', 'Најдете ја поставката'),
        ol: [
          L('Log in to the Roblox account.', 'Најавете се на Roblox сметката.'),
          L('Open Settings using the gear icon.', 'Отворете Settings преку иконата за запче.'),
          L('Select Security.', 'Изберете Security.'),
          L('Look for 2-Step Verification.', 'Побарајте 2-Step Verification.'),
        ],
      },
      {
        h: L('Review the options', 'Прегледајте ги опциите'),
        p: [
          L('Roblox may show more than one verification method depending on the account. Review the methods offered and choose the one appropriate for the account.', 'Roblox може да покаже повеќе од еден метод за потврда, зависно од сметката. Прегледајте ги понудените методи и изберете го соодветниот.'),
        ],
      },
      {
        h: L('Turn it on', 'Вклучете ја'),
        p: [
          L('Follow the on-screen instructions to enable the selected method. If Roblox asks for a verified email or another prerequisite, complete that first.', 'Следете ги упатствата на екранот за да го вклучите избраниот метод. Ако Roblox бара потврдена е-пошта или друг предуслов, прво тоа завршете го.'),
        ],
      },
      {
        h: L('Check that it works', 'Проверете дека работи'),
        p: [
          L('Sign out and perform a normal login on your own test device. Check whether Roblox asks for the additional verification step.', 'Одјавете се и направете нормална најава на ваш тест уред. Проверете дали Roblox го бара дополнителниот чекор за потврда.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should keep the account recovery email/contact information secure and should never share verification codes with another person.', 'Родителите треба да ја чуваат е-поштата/контактот за враќање на сметката безбедно и никогаш да не ги споделуваат кодовите за потврда со друго лице.'),
        ],
      },
    ],
  },
  'rb-kh-02': {
    id: 'rb-kh-02',
    track: 'roblox',
    title: L('Account Information & Age Status', 'Информации за сметка и статус на возраст'),
    tags: [L('Account Info', 'Инфо за сметка'), L('Age', 'Возраст')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox uses information about an account’s age to determine which features, communication options, and protections may be available. The exact controls can therefore look different on accounts belonging to different age groups. Parents should know where the account information is located and understand whether age verification has been completed. This is especially important when reviewing chat and other communication features.', 'Roblox ги користи податоците за возраста на сметката за да одреди кои функции, опции за комуникација и заштити се достапни. Затоа контролите можат да изгледаат различно кај различни возрасни групи. Родителите треба да знаат каде се информациите за сметката и дали е завршена проверка на возраст. Тоа е особено важно при преглед на чет и други комуникациски функции.'),
        ],
      },
      {
        h: L('Find account information', 'Најдете информации за сметката'),
        ol: [
          L('Open Roblox and go to Settings.', 'Отворете Roblox и одете во Settings.'),
          L('Open Account Info or the current account-information section.', 'Отворете Account Info или тековниот дел за информации за сметка.'),
          L('Review the age/date-of-birth information shown for the account.', 'Прегледајте ги податоците за возраст/датум на раѓање прикажани за сметката.'),
        ],
      },
      {
        h: L('Check age verification', 'Проверете ја потврдата на возраст'),
        p: [
          L('Look for any indication that the account has completed Roblox\'s age-check or age-verification process. Availability and wording can vary by account and region.', 'Побарајте знак дека сметката ја поминала проверката на возраст на Roblox. Достапноста и формулацијата можат да се разликуваат по сметка и регион.'),
        ],
      },
      {
        h: L('Understand the effect', 'Разберете го ефектот'),
        p: [
          L('Return to the relevant communication/privacy settings and note which features are available for this account.', 'Вратете се на поставките за комуникација/приватност и забележете кои функции се достапни за оваа сметка.'),
        ],
      },
      {
        h: L('Keep information accurate', 'Чувајте ги податоците точни'),
        p: [
          L('Do not change age information simply to unlock a feature. Use the account\'s real information and follow Roblox\'s official process if an age correction or verification is needed.', 'Не менувајте возраст само за да отклучите функција. Користете ги вистинските податоци на сметката и следете го официјалниот процес на Roblox ако треба корекција или потврда на возраст.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Age-related features can change over time. Parents should review the current account status rather than assuming that another child’s account has the same options.', 'Функциите поврзани со возраст се менуваат со време. Родителите треба да го прегледаат тековниот статус на сметката наместо да претпоставуваат дека друга детска сметка ги има истите опции.'),
        ],
      },
    ],
  },
  'rb-kh-03': {
    id: 'rb-kh-03',
    track: 'roblox',
    title: L('Parental Controls & Linking a Parent Account', 'Родителска контрола и поврзување на родителска сметка'),
    tags: [L('Parental Controls', 'Родителска контрола'), L('Linking', 'Поврзување')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox provides a Parental Controls area where a parent can manage a child’s experience from a linked parent account. Depending on the account and current Roblox interface, this area can include communication, content, screen-time, spending, and other controls. Linking the accounts allows the parent to manage settings without relying only on the child’s device. The available controls can depend on the child’s age and account status.', 'Roblox нуди дел Parental Controls каде родител може да го управува искуството на детето од поврзана родителска сметка. Зависно од сметката и тековниот интерфејс, тука може да има комуникација, содржина, време пред екран, трошење и други контроли. Поврзувањето им овозможува на родителите да управуваат без да се потпираат само на уредот на детето. Достапните контроли зависат од возраста и статусот на сметката.'),
        ],
      },
      {
        h: L('Open Parental Controls', 'Отворете Parental Controls'),
        ol: [
          L('Log in to the parent account.', 'Најавете се на родителската сметка.'),
          L('Open Settings.', 'Отворете Settings.'),
          L('Select Parental Controls.', 'Изберете Parental Controls.'),
        ],
      },
      {
        h: L('Link or select the child', 'Поврзете или изберете го детето'),
        p: [
          L('If the parent account is not yet linked, follow Roblox\'s current linking process. Once linked, select the child account you want to manage.', 'Ако родителската сметка уште не е поврзана, следете го тековниот процес на поврзување на Roblox. Кога е поврзана, изберете ја детската сметка што сакате да ја управувате.'),
        ],
      },
      {
        h: L('Open Settings You Manage', 'Отворете Settings You Manage'),
        p: [
          L('Select Settings You Manage to see the categories available to the parent.', 'Изберете Settings You Manage за да ги видите категориите достапни за родителот.'),
        ],
      },
      {
        h: L('Review the categories', 'Прегледајте ги категориите'),
        p: [
          L('Go through Communication, Content Restrictions, Screen Time, Spending Restrictions, Connections, and other available sections. Not every account will show exactly the same options.', 'Поминете низ Communication, Content Restrictions, Screen Time, Spending Restrictions, Connections и други достапни делови. Не секоја сметка ги покажува точно истите опции.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Use the parent account for parent-managed settings. Check the child\'s account afterward to confirm that the intended restrictions are active.', 'Користете ја родителската сметка за поставки што ги управува родителот. Потоа проверете ја сметката на детето за да потврдите дека ограничувањата се активни.'),
        ],
      },
    ],
  },
  'rb-kh-04': {
    id: 'rb-kh-04',
    track: 'roblox',
    title: L('Experience Chat', 'Чет во искуство'),
    tags: [L('Experience Chat', 'Чет во искуство'), L('Communication', 'Комуникација')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Experience Chat is the text-chat functionality used for communication inside Roblox experiences that support it. Roblox provides communication controls that can limit how children communicate with other users. The available options depend on the account’s age and other eligibility factors. Parents should review the setting and understand that some experiences may also contain communication systems created independently by their developers.', 'Experience Chat е текстуален чет во Roblox искуства што го поддржуваат. Roblox нуди контроли што можат да ограничат како децата комуницираат со други корисници. Достапните опции зависат од возраста на сметката и други услови. Родителите треба да ја прегледаат поставката и да знаат дека некои искуства можат да имаат и сопствени системи за комуникација направени од развивачите.'),
        ],
      },
      {
        h: L('Find the setting', 'Најдете ја поставката'),
        ol: [
          L('Open Settings.', 'Отворете Settings.'),
          L('Select Parental Controls.', 'Изберете Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Communication.', 'Отворете Settings You Manage → Communication.'),
          L('Look for Experience Chat or the current equivalent chat control.', 'Побарајте Experience Chat или тековната еквивалентна контрола за чет.'),
        ],
      },
      {
        h: L('Review the available option', 'Прегледајте ја достапната опција'),
        p: [
          L('Read the descriptions Roblox provides for the available communication levels. The options shown can differ depending on the child\'s age and account status.', 'Прочитајте ги описите што Roblox ги дава за достапните нивоа на комуникација. Прикажаните опции можат да се разликуваат според возраста и статусот на сметката.'),
        ],
      },
      {
        h: L('Configure it', 'Поставете ја'),
        p: [
          L('Choose the level appropriate for the child and save/confirm the change if Roblox asks you to do so.', 'Изберете ниво соодветно за детето и зачувајте/потврдете ја промената ако Roblox тоа го бара.'),
        ],
      },
      {
        h: L('Check inside an experience', 'Проверете во искуство'),
        p: [
          L('Open an experience that supports Roblox chat and check whether the communication behavior matches the selected setting.', 'Отворете искуство што поддржува Roblox чет и проверете дали однесувањето на комуникацијата се совпаѓа со избраната поставка.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Important: platform-level controls may not cover every communication feature created independently by an experience developer. Parents should therefore consider both Roblox settings and the individual experience.', 'Важно: контролите на платформата може да не ги покријат сите функции за комуникација направени од развивач на искуство. Родителите треба да ги гледаат и поставките на Roblox и самото искуство.'),
        ],
      },
    ],
  },
  'rb-kh-05': {
    id: 'rb-kh-05',
    track: 'roblox',
    title: L('Direct Chat / Direct Communication', 'Директен чет / директна комуникација'),
    tags: [L('Direct Chat', 'Direct Chat'), L('Communication', 'Комуникација')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Direct communication allows users to communicate more privately than a public experience chat. Roblox has introduced different communication features over time, and the exact wording and availability can depend on age, region, and account status. Parents should look under the Communication controls to see which direct-chat options are available. The goal is to understand who can communicate with the child and which controls the parent can manage.', 'Директната комуникација им овозможува на корисниците да разговараат поприватно отколку јавниот чет во искуство. Roblox со време воведува различни функции, а точниот назив и достапноста зависат од возраст, регион и статус на сметка. Родителите треба да ги погледнат контролите Communication за да видат кои опции за директен чет се достапни. Целта е да се разбере кој може да комуницира со детето и што може родителот да управува.'),
        ],
      },
      {
        h: L('Open communication controls', 'Отворете ги контролите за комуникација'),
        ol: [
          L('Go to Settings.', 'Одете во Settings.'),
          L('Open Parental Controls.', 'Отворете Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Communication.', 'Отворете Settings You Manage → Communication.'),
        ],
      },
      {
        h: L('Look for direct communication', 'Побарајте директна комуникација'),
        p: [
          L('Review any option labelled Direct Chat, direct communication, or a similar current term. If the option is not shown, note that it is not available for that test account.', 'Прегледајте опција означена Direct Chat, direct communication или сличен тековен термин. Ако опцијата не се покажува, забележете дека не е достапна за таа тест сметка.'),
        ],
      },
      {
        h: L('Read the options', 'Прочитајте ги опциите'),
        p: [
          L('Review who can communicate with the child under each available option. Do not assume that the same options are available to every age group.', 'Прегледајте кој може да комуницира со детето под секоја достапна опција. Не претпоставувајте дека истите опции важат за секоја возрасна група.'),
        ],
      },
      {
        h: L('Configure and verify', 'Поставете и проверете'),
        p: [
          L('Select the desired restriction and then check the child\'s account to confirm that the setting has taken effect.', 'Изберете го саканото ограничување и потоа проверете ја сметката на детето за да потврдите дека поставката е применета.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Communication settings can change as Roblox updates its age-based system. Parents should use the options actually displayed for their child\'s account.', 'Поставките за комуникација се менуваат кога Roblox го ажурира системот според возраст. Родителите треба да ги користат опциите што навистина се прикажани за сметката на детето.'),
        ],
      },
    ],
  },
  'rb-kh-06': {
    id: 'rb-kh-06',
    track: 'roblox',
    title: L('Voice Chat', 'Гласовен чет'),
    tags: [L('Voice Chat', 'Гласовен чет'), L('Microphone', 'Микрофон')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Voice Chat allows eligible Roblox users to communicate using live audio in supported experiences. It is different from ordinary text chat because communication happens through a microphone. Roblox currently limits Voice Chat by eligibility requirements such as age checking and availability in supported regions. Parents should understand where the control appears and how to disconnect it when it is available.', 'Voice Chat им овозможува на подобни корисници да комуницираат со жив звук во поддржани искуства. Се разликува од обичен текст чет затоа што оди преку микрофон. Roblox моментално го ограничува Voice Chat со услови како проверка на возраст и достапност во поддржани региони. Родителите треба да знаат каде се појавува контролата и како да ја исклучат кога е достапна.'),
        ],
      },
      {
        h: L('Check eligibility', 'Проверете подобност'),
        ol: [
          L('Use the child\'s account and open Roblox.', 'Користете ја сметката на детето и отворете Roblox.'),
          L('Confirm whether the account meets Roblox\'s current age/age-check requirements for Voice Chat.', 'Потврдете дали сметката ги исполнува тековните барања на Roblox за возраст за Voice Chat.'),
          L('Availability can also depend on region and the experience.', 'Достапноста може да зависи и од регионот и од искуството.'),
        ],
      },
      {
        h: L('Find Voice Chat', 'Најдете Voice Chat'),
        p: [
          L('Open a supported experience. Look for the Voice Chat, headphone, or microphone control, or open the experience\'s settings/menu.', 'Отворете поддржано искуство. Побарајте контрола Voice Chat, слушалки или микрофон, или отворете ги поставките/менито на искуството.'),
        ],
      },
      {
        h: L('Connect or disconnect', 'Поврзете или исклучете'),
        p: [
          L('If Voice Chat is available, use the control to connect or disconnect voice communication. The exact icon or wording can vary by device and Roblox version.', 'Ако Voice Chat е достапен, користете ја контролата за да се поврзете или исклучите. Точната икона или формулација можат да се разликуваат по уред и верзија на Roblox.'),
        ],
      },
      {
        h: L('Review parental communication controls', 'Прегледајте ги родителските контроли за комуникација'),
        p: [
          L('Return to Parental Controls → Communication and review any available controls that affect the child\'s communication.', 'Вратете се на Parental Controls → Communication и прегледајте ги контролите што влијаат на комуникацијата на детето.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should explain microphone privacy as well: a child should avoid saying their full name, school, address, phone number, or other identifying information in voice conversations.', 'Родителите треба да ја објаснат и приватноста на микрофонот: детето не треба да го кажува целото име, училиште, адреса, телефон или други идентификациски податоци во гласовни разговори.'),
        ],
      },
    ],
  },
  'rb-kh-07': {
    id: 'rb-kh-07',
    track: 'roblox',
    title: L('Party / Group Communication', 'Забава / групна комуникација'),
    tags: [L('Party', 'Забава'), L('Communication', 'Комуникација')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox supports Party-related communication features that can allow users to coordinate or communicate with others. The exact Party options can change as Roblox updates its communication system. Parents should check whether Party or Group Party controls are available for the child’s account. Reviewing this section helps parents understand another route through which users may communicate.', 'Roblox поддржува функции за Party што им овозможуваат на корисниците да се координираат или комуницираат. Точните опции за Party се менуваат кога Roblox го ажурира системот. Родителите треба да проверат дали има контроли Party или Group Party за сметката на детето. Овој дел помага да се разбере уште една патека за комуникација.'),
        ],
      },
      {
        h: L('Open the communication section', 'Отворете го делот за комуникација'),
        ol: [
          L('Go to Settings.', 'Одете во Settings.'),
          L('Open Parental Controls.', 'Отворете Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Communication.', 'Отворете Settings You Manage → Communication.'),
        ],
      },
      {
        h: L('Find Party controls', 'Најдете контроли за Party'),
        p: [
          L('Look for Party, Group Party, or the current equivalent communication option. If it is not shown, the feature may not be available for that account.', 'Побарајте Party, Group Party или тековната еквивалентна опција. Ако не се покажува, функцијата може да не е достапна за таа сметка.'),
        ],
      },
      {
        h: L('Read the choices', 'Прочитајте ги изборите'),
        p: [
          L('Review the available options and the audience described by Roblox. Age and account status can affect what is shown.', 'Прегледајте ги достапните опции и публиката што ја опишува Roblox. Возраста и статусот на сметката влијаат на она што се покажува.'),
        ],
      },
      {
        h: L('Configure and check', 'Поставете и проверете'),
        p: [
          L('Choose the desired option and then check the child\'s account to confirm the setting is reflected.', 'Изберете ја саканата опција и потоа проверете ја сметката на детето за да потврдите дека поставката е применета.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should review Party controls together with Experience Chat, Direct Communication, and Connections because these features can provide different communication routes.', 'Родителите треба да ги прегледаат контролите за Party заедно со Experience Chat, Direct Communication и Connections затоа што овие функции нудат различни патеки за комуникација.'),
        ],
      },
    ],
  },
  'rb-kh-08': {
    id: 'rb-kh-08',
    track: 'roblox',
    title: L('Connections / Friends', 'Врски / пријатели'),
    tags: [L('Connections', 'Врски'), L('Friends', 'Пријатели')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Connections (previously commonly called Friends) are the people the child has added or connected with on Roblox. Reviewing connections helps parents understand who the child is interacting with and what management options are available. Roblox provides user-level actions such as removing or blocking another user, depending on the interface. Parents should periodically review the child\'s connections rather than relying only on chat settings.', 'Connections (порано често Friends) се луѓето што детето ги додало или поврзало на Roblox. Прегледот им помага на родителите да разберат со кого детето комуницира и кои опции за управување се достапни. Roblox нуди акции како отстранување или блокирање, зависно од интерфејсот. Родителите периодично треба да ги прегледаат врските на детето, а не само поставките за чет.'),
        ],
      },
      {
        h: L('Open Connections', 'Отворете Connections'),
        ol: [
          L('Open the child\'s Roblox profile or the Connections/Friends area.', 'Отворете го профилот на детето или делот Connections/Friends.'),
          L('Review the users currently connected to the child.', 'Прегледајте ги корисниците моментално поврзани со детето.'),
        ],
      },
      {
        h: L('Open a profile', 'Отворете профил'),
        p: [
          L('Select a connection to view the profile and the actions currently offered by Roblox.', 'Изберете врска за да го видите профилот и акциите што моментално ги нуди Roblox.'),
        ],
      },
      {
        h: L('Review management options', 'Прегледајте ги опциите за управување'),
        p: [
          L('Look for options such as Remove/Unfriend, Block, or Report, depending on where you opened the profile.', 'Побарајте опции како Remove/Unfriend, Block или Report, зависно од тоа каде го отворивте профилот.'),
        ],
      },
      {
        h: L('Use Block when necessary', 'Користете Block кога треба'),
        p: [
          L('Choose Block User when the goal is to prevent unwanted interaction with a particular account. Confirm the action if Roblox asks.', 'Изберете Block User кога целта е да се спречи несакана интеракција со конкретна сметка. Потврдете ја акцијата ако Roblox тоа го бара.'),
        ],
      },
      {
        h: L('Review from the parent account', 'Прегледајте од родителската сметка'),
        p: [
          L('Where available, open Parental Controls → Connections to see what parent-management options are provided.', 'Каде што е достапно, отворете Parental Controls → Connections за да видите кои опции за управување ги има родителот.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents do not need to know every person on a child\'s list personally, but they should encourage children to connect only with people they recognize and trust.', 'Родителите не мора лично да го познаваат секого на листата, но треба да ги охрабрат децата да се поврзуваат само со луѓе што ги препознаваат и им веруваат.'),
        ],
      },
    ],
  },
  'rb-kh-09': {
    id: 'rb-kh-09',
    track: 'roblox',
    title: L('Privacy & Visibility Settings', 'Поставки за приватност и видливост'),
    tags: [L('Privacy', 'Приватност'), L('Visibility', 'Видливост')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Privacy settings control aspects of how an account can interact with other users and what information or activity may be visible. Roblox’s privacy options can vary according to age and account status. The safest way to understand the settings is to review the defaults first and then read each available option before changing it. Parents should avoid assuming that a privacy setting controls every feature in every experience.', 'Поставките за приватност контролираат како сметката комуницира со други корисници и што може да биде видливо. Опциите на Roblox се разликуваат според возраст и статус на сметка. Најбезбедно е прво да се видат стандардните поставки, па да се прочита секоја опција пред промена. Родителите не треба да претпоставуваат дека една поставка за приватност ги контролира сите функции во секое искуство.'),
        ],
      },
      {
        h: L('Find privacy controls', 'Најдете ги контролите за приватност'),
        ol: [
          L('Open Settings.', 'Отворете Settings.'),
          L('Look for Privacy & Content Restrictions or the current privacy-related section.', 'Побарајте Privacy & Content Restrictions или тековниот дел за приватност.'),
        ],
      },
      {
        h: L('Review every available option', 'Прегледајте ја секоја достапна опција'),
        p: [
          L('Read each option and its description. Record the default state before making changes.', 'Прочитајте ја секоја опција и нејзиниот опис. Забележете ја стандардната состојба пред промени.'),
        ],
      },
      {
        h: L('Configure an option', 'Поставете опција'),
        p: [
          L('Select the more restrictive option when appropriate for the child, then save/confirm if required.', 'Изберете ја порестриктивната опција кога тоа одговара за детето, потоа зачувајте/потврдете ако се бара.'),
        ],
      },
      {
        h: L('Check the result', 'Проверете го резултатот'),
        p: [
          L('Use the child\'s account and, if useful, a second controlled account to see how the change affects the relevant interaction or visibility.', 'Користете ја сметката на детето и, ако е корисно, втора контролирана сметка за да видите како промената влијае на интеракцијата или видливоста.'),
        ],
      },
      {
        h: L('Review after updates', 'Прегледајте после ажурирања'),
        p: [
          L('Roblox can change settings and terminology. Revisit this section after major app or platform updates.', 'Roblox може да ги менува поставките и термините. Вратете се на овој дел после поголеми ажурирања на апликацијата или платформата.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Privacy settings should be reviewed together with communication, Connections, and profile information because these controls can interact.', 'Поставките за приватност треба да се прегледаат заедно со комуникација, Connections и информациите на профилот затоа што овие контроли можат да се преклопуваат.'),
        ],
      },
    ],
  },
  'rb-kh-10': {
    id: 'rb-kh-10',
    track: 'roblox',
    title: L('Content Maturity', 'Зрелост на содржина'),
    tags: [L('Content Maturity', 'Зрелост на содржина'), L('Restrictions', 'Ограничувања')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Content Maturity helps parents control the level of content that a child can access in Roblox experiences. Roblox assigns maturity information to experiences and provides parental controls for restricting access. A restricted experience may still be visible in some searches even when the child cannot play it. Parents should therefore check both search visibility and actual access.', 'Content Maturity им помага на родителите да го контролираат нивото на содржина што детето може да го пристапи во Roblox искуства. Roblox доделува информации за зрелост и нуди родителска контрола за ограничување. Ограничено искуство може сепак да се гледа во некои пребарувања и кога детето не може да го игра. Затоа проверете и видливост во пребарување и вистински пристап.'),
        ],
      },
      {
        h: L('Open Content Maturity', 'Отворете Content Maturity'),
        ol: [
          L('Go to Settings.', 'Одете во Settings.'),
          L('Open Parental Controls.', 'Отворете Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Content Restrictions → Content Maturity.', 'Отворете Settings You Manage → Content Restrictions → Content Maturity.'),
        ],
      },
      {
        h: L('Review the current level', 'Прегледајте го тековното ниво'),
        p: [
          L('Read the current maturity level and Roblox\'s description of what that level means.', 'Прочитајте го тековното ниво на зрелост и описот на Roblox што значи тоа ниво.'),
        ],
      },
      {
        h: L('Choose an appropriate level', 'Изберете соодветно ниво'),
        p: [
          L('Select the level that matches the age and maturity you consider appropriate for the child.', 'Изберете ниво што одговара на возраста и зрелоста што ја сметате за соодветна за детето.'),
        ],
      },
      {
        h: L('Check an experience', 'Проверете искуство'),
        p: [
          L('Search for an experience with a higher maturity level and see what happens when the child tries to open it.', 'Пребарајте искуство со повисоко ниво на зрелост и видете што се случува кога детето се обидува да го отвори.'),
        ],
      },
      {
        h: L('Explain the result', 'Објаснете го резултатот'),
        p: [
          L('If the experience remains visible but cannot be opened, explain to the child that search visibility does not necessarily mean permission to play.', 'Ако искуството остане видливо но не може да се отвори, објаснете му на детето дека видливост во пребарување не значи дозвола за играње.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should use Content Maturity as one layer of protection and still discuss the types of experiences the child is choosing.', 'Родителите треба да го користат Content Maturity како еден слој заштита и сепак да разговараат за типовите искуства што ги избира детето.'),
        ],
      },
    ],
  },
  'rb-kh-11': {
    id: 'rb-kh-11',
    track: 'roblox',
    title: L('Blocked Experiences / Games', 'Блокирани искуства / игри'),
    tags: [L('Blocked Games', 'Блокирани игри'), L('Content', 'Содржина')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox allows parents to block specific experiences when they do not want a child to access a particular game. This is useful when a parent has reviewed an experience and decided that it is not suitable for the child. Blocking a specific experience is different from setting an overall content-maturity level. It gives the parent a more targeted control.', 'Roblox им овозможува на родителите да блокираат конкретни искуства кога не сакаат детето да пристапи до одредена игра. Тоа е корисно кога родителот прегледал искуство и решил дека не е соодветно. Блокирањето на конкретно искуство се разликува од општото ниво на зрелост на содржина. Му дава на родителот поцелна контрола.'),
        ],
      },
      {
        h: L('Find Blocked Games', 'Најдете Blocked Games'),
        ol: [
          L('Open Settings.', 'Отворете Settings.'),
          L('Go to Parental Controls.', 'Одете во Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Settings You Manage → Content Restrictions.', 'Отворете Settings You Manage → Content Restrictions.'),
          L('Look for Blocked Games or Blocked Experiences.', 'Побарајте Blocked Games или Blocked Experiences.'),
        ],
      },
      {
        h: L('Add an experience', 'Додадете искуство'),
        p: [
          L('Choose the option to add a blocked experience and search for the game you want to restrict.', 'Изберете ја опцијата за додавање блокирано искуство и пребарајте ја играта што сакате да ја ограничите.'),
        ],
      },
      {
        h: L('Block it', 'Блокирајте ја'),
        p: [
          L('Select the experience and confirm the block if Roblox asks you to do so.', 'Изберете го искуството и потврдете го блокирањето ако Roblox тоа го бара.'),
        ],
      },
      {
        h: L('Check the child\'s account', 'Проверете ја сметката на детето'),
        p: [
          L('Search for the blocked experience from the child\'s account and try to open it.', 'Пребарајте го блокираното искуство од сметката на детето и обидете се да го отворите.'),
        ],
      },
      {
        h: L('Unblock later', 'Одблокирајте подоцна'),
        p: [
          L('Return to the same section if you want to remove the restriction.', 'Вратете се на истиот дел ако сакате да го тргнете ограничувањето.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents can combine specific blocked experiences with Content Maturity rather than relying on only one type of restriction.', 'Родителите можат да комбинираат конкретни блокирани искуства со Content Maturity наместо да се потпираат само на еден тип ограничување.'),
        ],
      },
    ],
  },
  'rb-kh-12': {
    id: 'rb-kh-12',
    track: 'roblox',
    title: L('Screen Time & Top Experiences', 'Време пред екран и топ искуства'),
    tags: [L('Screen Time', 'Време пред екран'), L('Top Experiences', 'Топ искуства')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox provides Screen Time controls that can help parents understand how much time a child spends on the platform and which experiences they use most. Where available, parents can configure a daily screen-time limit. These controls are intended to support healthy use of the platform, rather than replace conversations about routines and appropriate gaming time.', 'Roblox нуди контроли Screen Time што им помагаат на родителите да разберат колку време детето поминува на платформата и кои искуства ги користи најмногу. Каде што е достапно, родителите можат да постават дневен лимит. Овие контроли се за здрава употреба, а не замена за разговори за рутини и соодветно време за игра.'),
        ],
      },
      {
        h: L('Open Screen Time', 'Отворете Screen Time'),
        ol: [
          L('Go to Settings.', 'Одете во Settings.'),
          L('Open Parental Controls.', 'Отворете Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Screen Time.', 'Отворете Screen Time.'),
        ],
      },
      {
        h: L('Review activity', 'Прегледајте ја активноста'),
        p: [
          L('Look at the usage information and Top Experiences information available for the account.', 'Погледнете ги информациите за употреба и Top Experiences достапни за сметката.'),
        ],
      },
      {
        h: L('Set a daily limit', 'Поставете дневен лимит'),
        p: [
          L('Choose Manage or the corresponding control and set a daily Screen Time Limit that fits your family rules.', 'Изберете Manage или соодветната контрола и поставете дневен Screen Time Limit што одговара на семејните правила.'),
        ],
      },
      {
        h: L('Explain what the limit means', 'Објаснете што значи лимитот'),
        p: [
          L('Tell the child what the daily limit is and what will happen when it is reached. Roblox\'s current interface will provide the relevant message or restriction.', 'Кажете му на детето кој е дневниот лимит и што ќе се случи кога ќе се достигне. Тековниот интерфејс на Roblox ќе ја даде соодветната порака или ограничување.'),
        ],
      },
      {
        h: L('Review regularly', 'Прегледувајте редовно'),
        p: [
          L('Use the information to discuss whether the current limit still makes sense and adjust it when appropriate.', 'Користете ги информациите за да разговарате дали тековниот лимит уште има смисла и прилагодете го кога треба.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Screen-time information can be useful for conversations with children, but parents should not assume that every device or platform records usage in exactly the same way.', 'Информациите за време пред екран се корисни за разговори со деца, но родителите не треба да претпоставуваат дека секој уред или платформа ја мери употребата на ист начин.'),
        ],
      },
    ],
  },
  'rb-kh-13': {
    id: 'rb-kh-13',
    track: 'roblox',
    title: L('Spending Restrictions', 'Ограничувања на трошење'),
    tags: [L('Spending', 'Трошење'), L('Robux', 'Robux')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox uses Robux and other purchase mechanisms within its platform and experiences. Parents can use Spending Restrictions, where available, to place limits on a child\'s Roblox spending. The exact controls and notifications can change, so parents should review what is currently offered for the child\'s account. Avoid making real purchases simply to test a setting.', 'Roblox користи Robux и други начини на купување во платформата и искуствата. Родителите можат да користат Spending Restrictions, каде што има, за да постават лимити на трошењето на детето. Точните контроли и известувања се менуваат, па прегледајте што моментално се нуди за сметката. Избегнувајте вистински купувања само за да тестирате поставка.'),
        ],
      },
      {
        h: L('Open Spending Restrictions', 'Отворете Spending Restrictions'),
        ol: [
          L('Go to Settings.', 'Одете во Settings.'),
          L('Open Parental Controls.', 'Отворете Parental Controls.'),
          L('Select the child account.', 'Изберете ја сметката на детето.'),
          L('Open Spending Restrictions.', 'Отворете Spending Restrictions.'),
        ],
      },
      {
        h: L('Review the current limit', 'Прегледајте го тековниот лимит'),
        p: [
          L('Check whether a monthly spending limit is configured and review any explanation Roblox provides.', 'Проверете дали е поставен месечен лимит на трошење и прегледајте го објаснувањето што го дава Roblox.'),
        ],
      },
      {
        h: L('Set a limit', 'Поставете лимит'),
        p: [
          L('Choose a reasonable limit and save the setting. For a child, the parent can set a low limit or choose the option that best matches the family\'s rules.', 'Изберете разумен лимит и зачувајте ја поставката. За дете, родителот може да стави низок лимит или опција што најдобро одговара на семејните правила.'),
        ],
      },
      {
        h: L('Review notifications', 'Прегледајте известувања'),
        p: [
          L('Check whether spending notifications are available and who receives them.', 'Проверете дали има известувања за трошење и кој ги прима.'),
        ],
      },
      {
        h: L('Monitor purchases', 'Следете ги купувањата'),
        p: [
          L('Review purchase activity through the available Roblox and device/app-store account controls. Do not rely on one control alone.', 'Прегледајте ја активноста на купување преку достапните контроли на Roblox и сметката во продавницата на уредот. Не се потпирајте само на една контрола.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Purchases made through an external app store may be subject to that store\'s own payment and parental-control system as well.', 'Купувањата преку надворешна продавница на апликации можат да подлежат и на нејзиниот систем за плаќање и родителска контрола.'),
        ],
      },
    ],
  },
  'rb-kh-14': {
    id: 'rb-kh-14',
    track: 'roblox',
    title: L('Block, Mute & Report', 'Блокирање, занемување и пријавување'),
    tags: [L('Block', 'Блокирање'), L('Mute', 'Занемување'), L('Report', 'Пријавување')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Roblox provides several tools for responding to unwanted interactions. Mute is designed to stop a user’s communication from reaching you in the relevant context, while Block is a stronger account-level interaction control. Report is used to alert Roblox about rule-breaking behavior or content. Parents should teach children where these tools are and when to use each one.', 'Roblox нуди неколку алатки за реакција на несакани интеракции. Mute е за да престане комуникацијата на корисник да ве достигнува во тој контекст, а Block е посилна контрола на ниво на сметка. Report се користи за да се извести Roblox за однесување или содржина што ги крши правилата. Родителите треба да ги научат децата каде се овие алатки и кога да се користи секоја.'),
        ],
      },
      {
        h: L('Find the tools in an experience', 'Најдете ги алатките во искуство'),
        ol: [
          L('Join an experience.', 'Влезете во искуство.'),
          L('Open the player list or experience menu.', 'Отворете ја листата играчи или менито на искуството.'),
          L('Select the relevant player where the current interface allows it.', 'Изберете го соодветниот играч каде што тековниот интерфејс тоа го дозволува.'),
          L('Look for Mute, Block, or Report.', 'Побарајте Mute, Block или Report.'),
        ],
      },
      {
        h: L('Use Mute', 'Користете Mute'),
        p: [
          L('Mute the user when the immediate goal is to stop hearing or receiving their communication in the relevant context.', 'Занемете го корисникот кога непосредната цел е да престанете да ја слушате или примате неговата комуникација во тој контекст.'),
        ],
      },
      {
        h: L('Use Block', 'Користете Block'),
        p: [
          L('Select Block User when the child should prevent unwanted interaction with that account. Confirm the action.', 'Изберете Block User кога детето треба да спречи несакана интеракција со таа сметка. Потврдете ја акцијата.'),
        ],
      },
      {
        h: L('Use Report Abuse', 'Користете Report Abuse'),
        p: [
          L('Choose Report when there is behavior or content that should be brought to Roblox\'s attention. Select the most accurate category and provide the requested information.', 'Изберете Report кога има однесување или содржина што треба да се достави до Roblox. Изберете ја најточната категорија и дајте ги бараните информации.'),
        ],
      },
      {
        h: L('Learn the difference', 'Научете ја разликата'),
        p: [
          L('Teach the child: Mute = stop the communication for yourself; Block = prevent unwanted interaction with a user; Report = tell Roblox about behavior/content that may violate its rules.', 'Научете го детето: Mute = запрете ја комуникацијата за себе; Block = спречете несакана интеракција со корисник; Report = кажете му на Roblox за однесување/содржина што може да ги крши правилата.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Parents should encourage children to tell a trusted adult about serious threats, coercion, requests for personal information, or other situations they do not feel able to handle alone.', 'Родителите треба да ги охрабрат децата да кажат на доверлив возрасен за сериозни закани, притисок, барања за лични податоци или други ситуации што не можат сами да ги решат.'),
        ],
      },
    ],
  },
  'rb-kh-15': {
    id: 'rb-kh-15',
    track: 'roblox',
    title: L('Account Recovery & Session Security', 'Враќање на сметка и безбедност на сесии'),
    tags: [L('Recovery', 'Враќање'), L('Security', 'Безбедност')],
    sections: [
      {
        h: L('What is this feature?', 'Што е оваа функција?'),
        p: [
          L('Account recovery is important because a child’s Roblox account may contain personal information, connections, purchase history, and access to digital items. Security settings can help protect the account, while recovery methods help the owner regain access if a password is forgotten or an account is compromised. Parents should know where security and recovery options are located and review them periodically.', 'Враќањето на сметка е важно затоа што детската Roblox сметка може да содржи лични податоци, врски, историја на купувања и дигитални предмети. Безбедносните поставки ја штитат сметката, а методите за враќање помагаат да се врати пристапот ако е заборавена лозинка или сметката е компромитирана. Родителите треба да знаат каде се опциите и периодично да ги прегледуваат.'),
        ],
      },
      {
        h: L('Open Security', 'Отворете Security'),
        ol: [
          L('Log in to the test account.', 'Најавете се на тест сметката.'),
          L('Open Settings.', 'Отворете Settings.'),
          L('Select Security.', 'Изберете Security.'),
        ],
      },
      {
        h: L('Review active security controls', 'Прегледајте ги активните безбедносни контроли'),
        p: [
          L('Look for 2-Step Verification and other current account-security options. Review what is enabled and what recovery information is connected to the account.', 'Побарајте 2-Step Verification и други тековни опции за безбедност. Прегледајте што е вклучено и кои податоци за враќање се поврзани со сметката.'),
        ],
      },
      {
        h: L('Review sessions/devices', 'Прегледајте сесии/уреди'),
        p: [
          L('If the current Roblox interface provides logged-in sessions or device management, review the listed sessions. Use only your own test account when testing sign-out controls.', 'Ако тековниот интерфејс на Roblox покажува најавени сесии или управување со уреди, прегледајте ги наведените сесии. Користете само ваша тест сметка кога ги тестирате контролите за одјава.'),
        ],
      },
      {
        h: L('Review account recovery', 'Прегледајте го враќањето на сметка'),
        p: [
          L('Open the official password/account-recovery flow without attempting to access another person\'s account. Note what verification information Roblox requires.', 'Отворете го официјалниот тек за враќање лозинка/сметка без да се обидувате да пристапите до туѓа сметка. Забележете кои податоци за потврда ги бара Roblox.'),
        ],
      },
      {
        h: L('Protect recovery information', 'Заштитете ги податоците за враќање'),
        p: [
          L('Make sure recovery email/contact information is controlled by the parent or responsible account owner and that passwords and verification codes are never shared.', 'Осигурајте се дека е-поштата/контактот за враќање ги контролира родителот или одговорниот сопственик и дека лозинките и кодовите за потврда никогаш не се споделуваат.'),
        ],
      },
      {
        h: L('Parent tip', 'Совет за родител'),
        p: [
          L('Never test account recovery or session controls using another person\'s account. Use a dedicated test account for research or learning.', 'Никогаш не тестирајте враќање на сметка или сесии на туѓа сметка. Користете посебна тест сметка за истражување или учење.'),
        ],
      },
    ],
  }
}
