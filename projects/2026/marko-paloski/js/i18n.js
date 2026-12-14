function L(en, mk) {
  return { en: en, mk: mk }
}

var UI = {
  kicker: L('Parents & educators', 'Родители и едукатори'),
  eyebrow: L('For parents and educators', 'За родители и едукатори'),
  homeTitle: L(
    'Understand their games. Guide their safety.',
    'Разберете ги нивните игри. Водете ја нивната безбедност.',
  ),
  welcome: L(
    'Practical guides, safety checklists, and step-by-step help for Roblox, Minecraft and Brawl Stars.',
    'Практични водичи, безбедносни списоци и чекор-по-чекор помош за Roblox, Minecraft и Brawl Stars.',
  ),
  gamePrompt: L('Which game are they playing?', 'Која игра ја играат?'),
  privacy: L('privacy', 'приватност'),
  search: L('search', 'пребарај'),
  close: L('close', 'затвори'),
  searchTitle: L('Search', 'Пребарување'),
  searchPlaceholder: L('Robux, Realms, gems…', 'Robux, Realms, скапоцени камења…'),
  searchHint: L(
    'All words must appear. Two letters minimum per word.',
    'Мора да се појават сите зборови. Најмалку две букви по збор.',
  ),
  searchEmpty: L(
    'Try Robux, Realms, chat, or gems.',
    'Обидете се со Robux, Realms, чет или скапоцени камења.',
  ),
  searchShort: L('Use words of at least two letters.', 'Користете зборови од најмалку две букви.'),
  searchNone: L(
    'No guides match all of those words. Pick a game from home instead.',
    'Ниеден водич не ги содржи сите тие зборови. Изберете игра од почетната страна.',
  ),
  footer: L(
    'GameWise — a guide for families and classrooms.',
    'GameWise — водич за семејства и училници.',
  ),
  back: L('back', 'назад'),
  startOver: L('start over', 'од почеток'),
  home: L('home', 'почетна'),
  missingTitle: L('That path is missing', 'Тој пат го нема'),
  missingBody: L(
    'Start again from the home screen and pick a game.',
    'Вратете се на почетната страна и изберете игра.',
  ),
  hideIntro: L('Hide explanation', 'Сокриј објаснување'),
  showIntro: L('Show explanation', 'Прикажи објаснување'),
  privacyTitle: L('Privacy', 'Приватност'),
  privacy1: L(
    'GameWise runs entirely in your browser. It does not create accounts and does not send what you tap to a server.',
    'GameWise работи целосно во прелистувачот. Не создава сметки и не комуницира со сервер.',
  ),
  privacy2: L('', ''),
  privacy3: L(
    'Search stays on this device. The hash in the address bar (after #) only remembers which step you opened.',
    'Пребарувањето останува на овој уред. Делот по # во адресата само памети кој чекор сте го отвориле.',
  ),
  langEn: 'EN',
  langMk: 'МК',
  langSr: 'SR/ME/HR/BS',
  langSq: 'SQ',
  langGroup: L('Language', 'Јазик'),
  docTitle: L(
    'GameWise — understand their games, guide their safety',
    'GameWise — разберете ги нивните игри, водете ја нивната безбедност',
  ),
  docDesc: L(
    'Practical guides, safety checklists, and step-by-step help for Roblox, Minecraft and Brawl Stars.',
    'Практични водичи, безбедносни списоци и чекор-по-чекор помош за Roblox, Minecraft и Brawl Stars.',
  ),
}

var SUPPORTED_LANGS = ['en', 'mk', 'sr', 'sq']
var currentLang = null

function getLang() {
  if (SUPPORTED_LANGS.indexOf(currentLang) !== -1) return currentLang
  try {
    var stored = localStorage.getItem('playsafe-lang')
    if (SUPPORTED_LANGS.indexOf(stored) !== -1) {
      currentLang = stored
      return stored
    }
  } catch (err) {}
  var nav = (navigator.language || '').toLowerCase()
  if (nav.indexOf('mk') === 0) currentLang = 'mk'
  else if (
    nav.indexOf('sr') === 0 ||
    nav.indexOf('sh') === 0 ||
    nav.indexOf('hr') === 0 ||
    nav.indexOf('bs') === 0 ||
    nav.indexOf('me') === 0 ||
    nav.indexOf('cnr') === 0
  )
    currentLang = 'sr'
  else if (nav.indexOf('sq') === 0) currentLang = 'sq'
  else currentLang = 'en'
  return currentLang
}

function setLang(lang) {
  if (SUPPORTED_LANGS.indexOf(lang) === -1) return
  currentLang = lang
  try {
    localStorage.setItem('playsafe-lang', lang)
  } catch (err) {}
}

function tx(value) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  var lang = getLang()
  if (Object.prototype.hasOwnProperty.call(value, lang) && value[lang] != null) {
    return String(value[lang])
  }
  return value.en || ''
}

function ui(key) {
  return tx(UI[key])
}

function flattenLang(value) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  return ((value.en || '') + ' ' + (value.mk || '') + ' ' + (value.sr || '') + ' ' + (value.sq || '')).trim()
}

function resolveLangPath(id) {
  var parts = id.split('.')
  if (parts[0] === 'ui') return UI[parts[1]]
  if (parts[0] === 'home') {
    var track = null
    HOME.tracks.forEach(function (item) {
      if (item.id === parts[1]) track = item
    })
    return track ? track[parts[2]] : null
  }
  if (parts[0] === 'shot') return GAME_SHOTS[parts[1]] ? GAME_SHOTS[parts[1]][parts[2]] : null
  if (parts[0] === 'glossary') return glossary[id.slice('glossary.'.length)]
  if (parts[0] === 'node') {
    var obj = GAME_NODES[parts[1]]
    var i = 2
    while (obj != null && i < parts.length) {
      var key = parts[i]
      obj = /^\d+$/.test(key) ? obj[Number(key)] : obj[key]
      i += 1
    }
    return obj
  }
  return null
}

function applyLangPack(pack) {
  if (!pack || !pack.language || !pack.strings) return
  var lang = pack.language
  pack.strings.forEach(function (item) {
    var obj = resolveLangPath(item.id)
    if (obj && typeof obj === 'object') obj[lang] = item.text
  })
}
