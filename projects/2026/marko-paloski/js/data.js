const GAME_ICONS = {
  roblox: 'img/roblox.png?v=user',
  minecraft: 'img/minecraft.png?v=creeper',
  brawlstars: 'img/brawlstars.png?v=user',
}

const GAME_SHOTS = {
  roblox: {
    src: 'img/roblox-shot.png?v=play',
    alt: L('Roblox', 'Roblox'),
  },
  minecraft: {
    src: 'img/minecraft-shot.jpg?v=play',
    alt: L('Minecraft', 'Minecraft'),
  },
  brawlstars: {
    src: 'img/brawlstars-shot.jpg?v=play2',
    alt: L('Brawl Stars', 'Brawl Stars'),
  },
}

function gameIconHtml(track, className) {
  var src = GAME_ICONS[track]
  if (!src) return ''
  return (
    '<img class="' +
    className +
    ' icon-' +
    track +
    '" src="' +
    src +
    '" alt="" decoding="async">'
  )
}

const HOME = {
  tracks: [
    {
      id: 'roblox',
      label: 'Roblox',
      hint: L('Experiences, chat, Robux', 'Игри, чет, Robux'),
      track: 'roblox',
      blurb: L(
        'An online gaming platform where users can create, play, and share games and interact with other players.',
        'Онлајн платформа за игри каде корисниците можат да создаваат, играат и споделуваат игри и да комуницираат со други играчи.',
      ),
    },
    {
      id: 'minecraft',
      label: 'Minecraft',
      hint: L('Worlds, Realms, Marketplace', 'Светови, Realms, Marketplace'),
      track: 'minecraft',
      blurb: L(
        'A sandbox game where players explore, build, craft, and survive in an open world made of blocks.',
        'Игра во песочник каде играчите истражуваат, градат, изработуваат предмети и преживуваат во отворен свет направен од коцки.',
      ),
    },
    {
      id: 'brawlstars',
      label: 'Brawl Stars',
      hint: L('Clubs, gems, Supercell ID', 'Клубови, скапоцени камења, Supercell ID'),
      track: 'brawlstars',
      blurb: L(
        'A multiplayer action game where players compete in fast-paced battles using characters with unique abilities.',
        'Мултиплеер акциска игра каде играчите се натпреваруваат во брзи битки со ликови со уникатни способности.',
      ),
    },
  ],
}

const nodes = GAME_NODES

function getNode(id) {
  return nodes[String(id)] || null
}

function parsePathIds(raw) {
  if (!raw) return []
  return String(raw)
    .split(',')
    .map(function (s) {
      return s.trim()
    })
    .filter(Boolean)
}

function pathToHash(track, ids) {
  return '#/' + track + '/Issue/' + ids.join(',')
}

function parseHash(hash) {
  var h = (hash || '').replace(/^#/, '') || '/'
  var clean = h.charAt(0) === '/' ? h : '/' + h
  if (clean === '/' || clean === '') return { view: 'home' }
  if (clean.indexOf('/search') === 0) {
    var q = new URLSearchParams(clean.split('?')[1] || '').get('q') || ''
    return { view: 'search', q: q }
  }
  if (clean.indexOf('/privacy') === 0) return { view: 'privacy' }

  var issue = clean.match(/^\/([^/]+)\/Issue\/([^/?]+)/i)
  if (issue) {
    return { view: 'issue', track: issue[1].toLowerCase(), ids: parsePathIds(issue[2]) }
  }
  return { view: 'home' }
}

function breadcrumb(ids) {
  var crumbs = [{ title: ui('home'), href: '#/' }]
  ids.forEach(function (id, i) {
    var node = getNode(id)
    if (!node) return
    crumbs.push({
      title: tx(node.title),
      href: pathToHash(node.track, ids.slice(0, i + 1)),
      id: id,
    })
  })
  return crumbs
}

function currentNode(ids) {
  if (!ids.length) return null
  return getNode(ids[ids.length - 1])
}

function isArticle(node) {
  return Boolean(node && node.sections && !node.children)
}

function allArticles() {
  return Object.keys(nodes)
    .map(function (k) {
      return nodes[k]
    })
    .filter(isArticle)
}

function nodeSearchBlob(article) {
  var parts = [flattenLang(article.title)]
  ;(article.tags || []).forEach(function (t) {
    parts.push(flattenLang(t))
  })
  ;(article.sections || []).forEach(function (s) {
    parts.push(flattenLang(s.h))
    ;(s.p || []).forEach(function (p) {
      parts.push(flattenLang(p))
    })
    ;(s.ul || []).forEach(function (li) {
      parts.push(flattenLang(li))
    })
  })
  return parts.join(' ').toLowerCase()
}

function searchArticles(query) {
  var terms = query
    .toLowerCase()
    .split(/\s+/)
    .map(function (t) {
      return t.trim()
    })
    .filter(function (t) {
      return t.length >= 2
    })
  if (!terms.length) return []

  return allArticles()
    .map(function (article) {
      var blob = nodeSearchBlob(article)
      var hits = terms.filter(function (t) {
        return blob.indexOf(t) !== -1
      }).length
      return { article: article, hits: hits }
    })
    .filter(function (x) {
      return x.hits === terms.length
    })
    .sort(function (a, b) {
      return tx(a.article.title).localeCompare(
        tx(b.article.title),
        getLang() === 'mk' ? 'mk' : getLang() === 'sr' ? 'sr' : getLang() === 'sq' ? 'sq' : 'en',
      )
    })
    .map(function (x) {
      return x.article
    })
}

function findPathTo(id) {
  var target = String(id)
  var roots = ['roblox', 'minecraft', 'brawlstars']
  function walk(current, trail) {
    var node = getNode(current)
    if (!node) return null
    var nextTrail = trail.concat([current])
    if (current === target) return nextTrail
    var children = node.children || []
    for (var i = 0; i < children.length; i++) {
      var found = walk(children[i], nextTrail)
      if (found) return found
    }
    return null
  }
  for (var r = 0; r < roots.length; r++) {
    var found = walk(roots[r], [])
    if (found) return found
  }
  return [target]
}

function highlightTerms(text, terms) {
  if (!terms.length) return escapeHtml(text)
  var escaped = terms.slice().sort(function (a, b) {
    return b.length - a.length
  }).map(escapeRegExp)
  var re = new RegExp('(' + escaped.join('|') + ')', 'ig')
  return escapeHtml(text).replace(re, '<mark>$1</mark>')
}

function linkGlossary(html) {
  var keys = Object.keys(glossary).sort(function (a, b) {
    return b.length - a.length
  })
  var re = new RegExp('\\b(' + keys.map(escapeRegExp).join('|') + ')\\b', 'gi')
  return html.replace(re, function (match) {
    var def = glossary[match] || glossary[Object.keys(glossary).find(function (k) {
      return k.toLowerCase() === match.toLowerCase()
    })]
    if (!def) return match
    return '<button type="button" class="term" data-def="' + escapeAttr(tx(def)) + '">' + match + '</button>'
  })
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/'/g, '&#39;')
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
