function gameTheme(state) {
  if (state.view === 'issue' && state.ids && state.ids[0]) return state.ids[0]
  return ''
}

function renderApp() {
  var root = document.querySelector('#app')
  var state = parseHash(location.hash)
  var theme = gameTheme(state)
  document.documentElement.lang = getLang()
  document.title = ui('docTitle')
  var meta = document.querySelector('meta[name="description"]')
  if (meta) meta.setAttribute('content', ui('docDesc'))
  document.body.className = theme ? 'theme-' + theme : 'theme-home'
  root.innerHTML = shell(state)
  bind(root, state)
}

function langSwitchHtml() {
  var lang = getLang()
  return (
    '<div class="lang-switch" role="group" aria-label="' +
    escapeAttr(ui('langGroup')) +
    '">' +
    '<button type="button" class="lang-btn' +
    (lang === 'en' ? ' is-active' : '') +
    '" data-set-lang="en" aria-pressed="' +
    (lang === 'en' ? 'true' : 'false') +
    '">EN</button>' +
    '<button type="button" class="lang-btn' +
    (lang === 'mk' ? ' is-active' : '') +
    '" data-set-lang="mk" aria-pressed="' +
    (lang === 'mk' ? 'true' : 'false') +
    '">МК</button>' +
    '<button type="button" class="lang-btn lang-btn-multi' +
    (lang === 'sr' ? ' is-active' : '') +
    '" data-set-lang="sr" aria-pressed="' +
    (lang === 'sr' ? 'true' : 'false') +
    '" aria-label="Serbian / Montenegrin / Croatian / Bosnian">SR/ME/HR/BS</button>' +
    '<button type="button" class="lang-btn' +
    (lang === 'sq' ? ' is-active' : '') +
    '" data-set-lang="sq" aria-pressed="' +
    (lang === 'sq' ? 'true' : 'false') +
    '">SQ</button>' +
    '</div>'
  )
}

function shell(state) {
  return (
    '<div class="page">' +
    '<header class="top">' +
    '<a class="brand" href="#/" aria-label="GameWise">' +
    '<span class="logo-badge" aria-hidden="true">' +
    '<svg class="logo-mark" viewBox="0 0 32 32">' +
    '<path fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" d="M16 6.4l8 3.2v7.3c0 5.5-3.4 9.5-8 11.1-4.6-1.6-8-5.6-8-11.1V9.6z"/>' +
    '<path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12.1 16.3l2.9 2.9 5.3-5.5"/>' +
    '</svg></span>' +
    '<span class="brand-text"><span class="brand-kicker">' +
    escapeHtml(ui('kicker')) +
    '</span><span class="brand-name">GameWise</span></span>' +
    '</a>' +
    '<nav class="top-nav" aria-label="GameWise">' +
    langSwitchHtml() +
    '<a href="#/privacy">' +
    escapeHtml(ui('privacy')) +
    '</a>' +
    '<button class="text-link" data-action="search" type="button">' +
    escapeHtml(ui('search')) +
    '</button>' +
    '</nav>' +
    '</header>' +
    '<main class="main">' +
    view(state) +
    '</main>' +
    '<footer class="foot">' +
    '<p>' +
    escapeHtml(ui('footer')) +
    '</p>' +
    '<a href="#/privacy">' +
    escapeHtml(ui('privacy')) +
    '</a>' +
    '</footer>' +
    '</div>' +
    '<div class="search-layer" hidden>' +
    '<div class="search-panel" role="dialog" aria-modal="true" aria-labelledby="search-title">' +
    '<div class="search-head"><h2 id="search-title">' +
    escapeHtml(ui('searchTitle')) +
    '</h2>' +
    '<button type="button" class="text-link" data-action="close-search">' +
    escapeHtml(ui('close')) +
    '</button></div>' +
    '<form class="search-form" data-search-form>' +
    '<label class="sr-only" for="search-input">' +
    escapeHtml(ui('searchTitle')) +
    '</label>' +
    '<input id="search-input" type="search" placeholder="' +
    escapeAttr(ui('searchPlaceholder')) +
    '" autocomplete="off" />' +
    '<button class="choice" type="submit">' +
    escapeHtml(ui('search')) +
    '</button>' +
    '</form>' +
    '<p class="search-hint">' +
    escapeHtml(ui('searchHint')) +
    '</p>' +
    '<div id="search-results" class="search-results"></div>' +
    '</div></div>' +
    '<div class="tip" hidden role="tooltip"></div>'
  )
}

function view(state) {
  if (state.view === 'privacy') return privacyView()
  if (state.view === 'issue') return issueView(state)
  return homeView()
}

function homeView() {
  return (
    '<section class="hero">' +
    '<p class="eyebrow">' +
    escapeHtml(ui('eyebrow')) +
    '</p>' +
    '<h1>' +
    escapeHtml(ui('homeTitle')) +
    '</h1>' +
    '<p class="welcome">' +
    escapeHtml(ui('welcome')) +
    '</p>' +
    '<p class="game-prompt">' +
    escapeHtml(ui('gamePrompt')) +
    '</p>' +
    '<div class="game-grid">' +
    HOME.tracks
      .map(function (t) {
        return (
          '<a class="game-card game-card-' +
          t.id +
          '" href="' +
          pathToHash(t.track, [t.id]) +
          '">' +
          gameIconHtml(t.id, 'game-logo') +
          '<span class="game-label">' +
          escapeHtml(t.label) +
          '</span>' +
          '<span class="game-hint">' +
          escapeHtml(tx(t.hint)) +
          '</span>' +
          '<span class="game-blurb">' +
          escapeHtml(tx(t.blurb)) +
          '</span>' +
          '</a>'
        )
      })
      .join('') +
    '</div></section>'
  )
}

function issueView(state) {
  var node = currentNode(state.ids)
  if (!node) {
    return (
      '<section class="empty"><h1>' +
      escapeHtml(ui('missingTitle')) +
      '</h1>' +
      '<div class="info-box"><p>' +
      escapeHtml(ui('missingBody')) +
      '</p></div>' +
      '<div class="choices"><a class="choice" href="#/">' +
      escapeHtml(ui('home')) +
      '</a></div></section>'
    )
  }

  var crumbs = breadcrumb(state.ids)
  var parentHref = crumbs.length > 2 ? crumbs[crumbs.length - 2].href : '#/'
  var fork =
    node.children &&
    node.children.length === 2 &&
    node.children.indexOf(node.id + '-problem') !== -1

  if (isArticle(node)) {
    var tags =
      node.tags && node.tags.length
        ? '<ul class="tags">' +
          node.tags
            .map(function (t) {
              return '<li>' + escapeHtml(tx(t)) + '</li>'
            })
            .join('') +
          '</ul>'
        : ''
    return (
      crumbNav(crumbs) +
      pageTitleHtml(node) +
      tags +
      '<article class="info-box article-box"><h2>' +
      escapeHtml(tx(node.title)) +
      '</h2>' +
      renderSections(node.sections) +
      '</article>' +
      '<div class="choices article-nav">' +
      '<a class="choice ghost" href="' +
      parentHref +
      '">' +
      escapeHtml(ui('back')) +
      '</a>' +
      '<a class="choice" href="#/">' +
      escapeHtml(ui('startOver')) +
      '</a></div>'
    )
  }

  var children = (node.children || []).map(getNode).filter(Boolean)
  var shot = introShotHtml(node)
  var intro = node.intro
    ? '<aside class="info-box' +
      (shot ? ' has-shot' : '') +
      '" data-collapsible>' +
      '<button type="button" class="collapse" aria-label="' +
      escapeAttr(ui('hideIntro')) +
      '">−</button>' +
      shot +
      '<p>' +
      escapeHtml(tx(node.intro)) +
      '</p></aside>'
    : ''

  var choiceClass = fork ? 'choices fork' : 'choices'
  return (
    crumbNav(crumbs) +
    pageTitleHtml(node) +
    intro +
    gameFactsHtml(node) +
    '<div class="' +
    choiceClass +
    '" role="list">' +
    children
      .map(function (child) {
        var href = pathToHash(child.track, state.ids.concat([child.id]))
        var extra = ''
        if (child.id.indexOf('-problem') !== -1) extra = ' choice-problem'
        if (child.id.indexOf('-know') !== -1) extra = ' choice-know'
        return (
          '<a class="choice' +
          extra +
          '" role="listitem" href="' +
          href +
          '">' +
          escapeHtml(tx(child.title)) +
          '</a>'
        )
      })
      .join('') +
    '</div>'
  )
}

function introShotHtml(node) {
  var shot = GAME_SHOTS[node.id]
  if (!shot) return ''
  return (
    '<img class="intro-shot" src="' +
    shot.src +
    '" alt="' +
    escapeAttr(tx(shot.alt)) +
    '" decoding="async">'
  )
}

function factIcon(kind) {
  if (kind === 'age') {
    return (
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3.2l6.5 2.4v5.6c0 4.2-2.7 7.3-6.5 8.6-3.8-1.3-6.5-4.4-6.5-8.6V5.6z"/>' +
      '<path d="M9.2 12.2l1.9 1.9 3.7-3.8"/>' +
      '</svg>'
    )
  }
  if (kind === 'platforms') {
    return (
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="2.5" y="4.5" width="13" height="10" rx="1.6"/>' +
      '<path d="M7 17.5h4M9 14.5v3"/>' +
      '<rect x="16.2" y="9" width="5.3" height="9" rx="1.3"/>' +
      '</svg>'
    )
  }
  return (
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="2.5" y="7" width="19" height="11" rx="3.5"/>' +
    '<path d="M7.2 12.5h.02M15.5 10.5v4M13.5 12.5h4"/>' +
    '</svg>'
  )
}

function gameFactsHtml(node) {
  if (!node.facts || !node.facts.length) return ''
  return (
    '<div class="game-facts" role="list">' +
    node.facts
      .map(function (fact) {
        var chips = (fact.chips || [])
          .map(function (chip) {
            return '<span class="fact-chip">' + escapeHtml(tx(chip)) + '</span>'
          })
          .join('')
        var chipRow = chips ? '<div class="fact-chips">' + chips + '</div>' : ''
        var text = fact.text
          ? '<p class="fact-text">' + escapeHtml(tx(fact.text)) + '</p>'
          : ''
        return (
          '<div class="fact fact-' +
          escapeAttr(fact.kind) +
          '" role="listitem">' +
          '<div class="fact-head">' +
          '<span class="fact-icon">' +
          factIcon(fact.kind) +
          '</span>' +
          '<span class="fact-label">' +
          escapeHtml(tx(fact.label)) +
          '</span></div>' +
          chipRow +
          text +
          '</div>'
        )
      })
      .join('') +
    '</div>'
  )
}

function pageTitleHtml(node) {
  var icon = node.track ? gameIconHtml(node.track, 'title-logo') : ''
  return (
    '<h1 class="page-title' +
    (icon ? ' with-logo' : '') +
    '">' +
    icon +
    '<span>' +
    escapeHtml(tx(node.title)) +
    '</span></h1>'
  )
}

function crumbNav(crumbs) {
  return (
    '<nav class="crumbs" aria-label="' +
    escapeAttr(ui('home')) +
    '">' +
    crumbs
      .map(function (c, i) {
        var last = i === crumbs.length - 1
        var label = escapeHtml(c.title)
        var item = last
          ? '<span class="crumb current">' + label + '</span>'
          : '<a class="crumb" href="' + c.href + '">' + label + '</a>'
        return item + (last ? '' : '<span class="crumb-sep" aria-hidden="true">›</span>')
      })
      .join('') +
    '</nav>'
  )
}

function renderSections(sections) {
  return (sections || [])
    .map(function (s) {
      var heading = s.h ? '<h3>' + linkGlossary(escapeHtml(tx(s.h))) + '</h3>' : ''
      var paras = (s.p || [])
        .map(function (p) {
          return '<p>' + linkGlossary(escapeHtml(tx(p))) + '</p>'
        })
        .join('')
      var list = ''
      if (s.ol) {
        list =
          '<ol>' +
          s.ol
            .map(function (li) {
              return '<li>' + linkGlossary(escapeHtml(tx(li))) + '</li>'
            })
            .join('') +
          '</ol>'
      } else if (s.ul) {
        list =
          '<ul>' +
          s.ul
            .map(function (li) {
              return '<li>' + linkGlossary(escapeHtml(tx(li))) + '</li>'
            })
            .join('') +
          '</ul>'
      }
      return '<section class="block">' + heading + paras + list + '</section>'
    })
    .join('')
}

function privacyView() {
  var paras = ['privacy1', 'privacy2', 'privacy3']
    .map(function (key) {
      var text = ui(key)
      return text ? '<p>' + escapeHtml(text) + '</p>' : ''
    })
    .join('')
  return (
    '<h1 class="page-title">' +
    escapeHtml(ui('privacyTitle')) +
    '</h1>' +
    '<article class="info-box article-box">' +
    paras +
    '</article>' +
    '<div class="choices"><a class="choice" href="#/">' +
    escapeHtml(ui('home')) +
    '</a></div>'
  )
}

function bind(root, state) {
  var searchLayer = root.querySelector('.search-layer')
  var input = root.querySelector('#search-input')
  var results = root.querySelector('#search-results')
  var tip = root.querySelector('.tip')

  root.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-set-lang'))
      renderApp()
    })
  })

  var searchBtn = root.querySelector('[data-action="search"]')
  if (searchBtn)
    searchBtn.addEventListener('click', function () {
      openSearch('')
    })
  var closeBtn = root.querySelector('[data-action="close-search"]')
  if (closeBtn) closeBtn.addEventListener('click', closeSearch)

  if (searchLayer) {
    searchLayer.addEventListener('click', function (e) {
      if (e.target === searchLayer) closeSearch()
    })
  }

  var form = root.querySelector('[data-search-form]')
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      paintResults(input.value, results)
    })
  }
  if (input)
    input.addEventListener('input', function () {
      paintResults(input.value, results)
    })

  root.querySelectorAll('[data-collapsible] .collapse').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('[data-collapsible]')
      var hidden = box.classList.toggle('collapsed')
      btn.textContent = hidden ? '+' : '−'
      btn.setAttribute('aria-label', hidden ? ui('showIntro') : ui('hideIntro'))
    })
  })

  if (state.view === 'search') openSearch(state.q || '')

  root.querySelectorAll('.term').forEach(function (el) {
    function show() {
      tip.hidden = false
      tip.textContent = el.dataset.def
      var r = el.getBoundingClientRect()
      var tw = Math.min(320, window.innerWidth - 24)
      var left = r.left
      if (left + tw > window.innerWidth - 12) left = window.innerWidth - tw - 12
      tip.style.width = tw + 'px'
      tip.style.left = Math.max(12, left) + 'px'
      tip.style.top = r.bottom + window.scrollY + 8 + 'px'
    }
    function hide() {
      tip.hidden = true
    }
    el.addEventListener('mouseenter', show)
    el.addEventListener('focus', show)
    el.addEventListener('mouseleave', hide)
    el.addEventListener('blur', hide)
  })

  function openSearch(q) {
    searchLayer.hidden = false
    input.value = q
    paintResults(q, results)
    input.focus()
  }

  function closeSearch() {
    searchLayer.hidden = true
    if (location.hash.indexOf('#/search') === 0) location.hash = '#/'
  }
}

function paintResults(q, results) {
  var articles = searchArticles(q)
  var terms = q
    .toLowerCase()
    .split(/\s+/)
    .filter(function (t) {
      return t.length >= 2
    })
  var names = { roblox: 'Roblox', minecraft: 'Minecraft', brawlstars: 'Brawl Stars' }

  if (!q.trim()) {
    results.innerHTML = '<p class="muted">' + escapeHtml(ui('searchEmpty')) + '</p>'
    return
  }
  if (!terms.length) {
    results.innerHTML = '<p class="muted">' + escapeHtml(ui('searchShort')) + '</p>'
    return
  }
  if (!articles.length) {
    results.innerHTML = '<p class="empty-search">' + escapeHtml(ui('searchNone')) + '</p>'
    return
  }

  results.innerHTML = articles
    .map(function (a) {
      var ids = findPathTo(a.id)
      var href = pathToHash(a.track, ids)
      var firstP = a.sections && a.sections[0] && a.sections[0].p && a.sections[0].p[0]
      var snippet = tx(firstP || a.intro || '').slice(0, 180)
      return (
        '<a class="result" href="' +
        href +
        '">' +
        gameIconHtml(a.track, 'result-logo') +
        '<span class="result-body"><span class="result-kicker">' +
        (names[a.track] || a.track) +
        '</span><span class="result-title">' +
        highlightTerms(tx(a.title), terms) +
        '</span><span class="result-snip">' +
        highlightTerms(snippet, terms) +
        '</span></span></a>'
      )
    })
    .join('')

  results.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.querySelector('.search-layer').hidden = true
    })
  })
}

renderApp()
window.addEventListener('hashchange', renderApp)
window.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return
  var layer = document.querySelector('.search-layer')
  if (layer && !layer.hidden) {
    layer.hidden = true
    if (location.hash.indexOf('#/search') === 0) location.hash = '#/'
  }
})
