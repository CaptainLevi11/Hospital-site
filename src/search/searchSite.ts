import {
  departments,
  doctors,
  documentEntries,
  getDepartmentCopy,
  getDepartmentName,
  hospitalGallery,
  hospitalStaff,
  helplineItems,
  importantLinks,
  newsItems,
  schemeItems,
  site,
} from '../data/content'

export type SearchHit = {
  id: string
  category: string
  title: string
  snippet: string
  to: string
}

function haystackIncludes(hay: string, q: string): boolean {
  return hay.toLowerCase().includes(q)
}

type TFn = (key: string) => string

export function globalSearch(query: string, locale: 'en' | 'mr', t: TFn): SearchHit[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const hits: SearchHit[] = []
  const seen = new Set<string>()
  const add = (h: SearchHit) => {
    const key = `${h.category}|${h.to}|${h.title}`
    if (seen.has(key)) return
    seen.add(key)
    hits.push(h)
  }

  const pageDefs = [
    { to: '/', titleKey: 'nav.home', snippetKey: 'search.snippets.home' },
    { to: '/about', titleKey: 'nav.about', snippetKey: 'search.snippets.about' },
    { to: '/departments', titleKey: 'nav.departments', snippetKey: 'search.snippets.departments' },
    { to: '/staff', titleKey: 'nav.staff', snippetKey: 'search.snippets.staff' },
    { to: '/gallery', titleKey: 'nav.gallery', snippetKey: 'search.snippets.gallery' },
    { to: '/doctors', titleKey: 'nav.doctors', snippetKey: 'search.snippets.doctors' },
    { to: '/schemes', titleKey: 'nav.schemes', snippetKey: 'search.snippets.schemes' },
    { to: '/documents', titleKey: 'nav.documents', snippetKey: 'search.snippets.documents' },
    { to: '/citizen', titleKey: 'nav.citizen', snippetKey: 'search.snippets.citizen' },
    { to: '/news', titleKey: 'nav.media', snippetKey: 'search.snippets.news' },
    { to: '/appointments', titleKey: 'nav.appointments', snippetKey: 'search.snippets.appointments' },
    { to: '/contact', titleKey: 'nav.contact', snippetKey: 'search.snippets.contact' },
    { to: '/emergency', titleKey: 'nav.emergency', snippetKey: 'search.snippets.emergency' },
    { to: '/patient-portal', titleKey: 'nav.portal', snippetKey: 'search.snippets.portal' },
    { to: '/search', titleKey: 'topBar.search', snippetKey: 'search.hint' },
  ] as const

  for (const p of pageDefs) {
    const title = t(p.titleKey)
    const snippet = t(p.snippetKey)
    if (haystackIncludes(`${title} ${snippet}`, q)) {
      add({
        id: `page-${p.to}`,
        category: t('search.catPages'),
        title,
        snippet,
        to: p.to,
      })
    }
  }

  /** Home CTAs, top-bar actions, footer shortcuts — searchable “buttons & options”. */
  const uiEntries = [
    { id: 'ui-home-sv', titleKey: 'home.scheduleVisit', to: '/appointments' },
    { id: 'ui-home-fd', titleKey: 'home.findDoctor', to: '/doctors' },
    { id: 'ui-home-vd', titleKey: 'home.viewDepartments', to: '/departments' },
    { id: 'ui-home-sch', titleKey: 'home.schemesCta', to: '/schemes' },
    { id: 'ui-home-cit', titleKey: 'home.citizenCta', to: '/citizen' },
    { id: 'ui-home-bn', titleKey: 'home.bookNow', to: '/appointments' },
    { id: 'ui-home-pl', titleKey: 'home.portalLogin', to: '/patient-portal' },
    { id: 'ui-home-rm', titleKey: 'home.readMore', to: '/about' },
    { id: 'ui-home-vg', titleKey: 'home.viewFullGallery', to: '/gallery' },
    { id: 'ui-home-vs', titleKey: 'home.viewAllStaff', to: '/staff' },
    { id: 'ui-home-an', titleKey: 'home.allNews', to: '/news' },
    { id: 'ui-home-vh', titleKey: 'home.viewHelplines', to: '/emergency' },
    { id: 'ui-home-gd', titleKey: 'home.goDocuments', to: '/documents' },
    { id: 'ui-home-pw', titleKey: 'home.pathwaysLink', to: '/departments' },
    { id: 'ui-home-od', titleKey: 'home.openDept', to: '/departments' },
    { id: 'ui-home-va', titleKey: 'home.viewAll', to: '/schemes' },
    { id: 'ui-top-sr', titleKey: 'topBar.screenReader', to: '/' },
    { id: 'ui-top-od', titleKey: 'topBar.openData', to: 'https://data.gov.in/' },
    { id: 'ui-top-qg', titleKey: 'topBar.quickGallery', to: '/gallery' },
    { id: 'ui-top-sq', titleKey: 'topBar.search', to: '/search' },
    { id: 'ui-nav-mc', titleKey: 'nav.menuCare', to: '/departments' },
    { id: 'ui-nav-mm', titleKey: 'nav.menuMedia', to: '/news' },
    { id: 'ui-nav-mi', titleKey: 'nav.menuInfo', to: '/schemes' },
    { id: 'ui-ft-pol', titleKey: 'footer.policies', to: '/documents' },
    { id: 'ui-ft-fb', titleKey: 'footer.feedback', to: '/contact' },
    { id: 'ui-ft-hp', titleKey: 'footer.help', to: '/contact' },
    { id: 'ui-ft-ct', titleKey: 'footer.contact', to: '/contact' },
    { id: 'ui-ft-pv', titleKey: 'footer.privacy', to: '/documents' },
    { id: 'ui-ft-ch', titleKey: 'footer.charter', to: '/documents' },
    { id: 'ui-ft-rti', titleKey: 'footer.rti', to: '/documents' },
    { id: 'ui-ft-gr', titleKey: 'footer.grievance', to: '/citizen' },
    { id: 'ui-ft-ql', titleKey: 'footer.quickLinks', to: '/' },
    { id: 'ui-ft-il', titleKey: 'footer.importantLinks', to: '/' },
  ] as const

  for (const u of uiEntries) {
    const title = t(u.titleKey)
    const snippet = t('search.snippets.uiAction')
    if (haystackIncludes(`${title} ${snippet}`, q)) {
      add({
        id: u.id,
        category: t('search.catUI'),
        title,
        snippet,
        to: u.to,
      })
    }
  }

  const a11yKeys = [
    'a11y.title',
    'a11y.open',
    'a11y.highContrast',
    'a11y.normalContrast',
    'a11y.highlightLinks',
    'a11y.invert',
    'a11y.fontInc',
    'a11y.fontDec',
    'a11y.fontReset',
    'a11y.textSpacing',
    'a11y.lineHeight',
    'a11y.hideImages',
    'a11y.bigCursor',
    'a11y.resetAll',
  ] as const

  for (const key of a11yKeys) {
    const title = t(key)
    const snippet = t('search.snippets.a11yTool')
    if (haystackIncludes(`${title} ${snippet}`, q)) {
      add({
        id: `a11y-${key}`,
        category: t('search.catUI'),
        title,
        snippet,
        to: '/',
      })
    }
  }

  const siteBlob = [
    site.name,
    site.nameMr,
    site.tagline,
    site.taglineMr,
    site.address,
    site.parentDept,
    site.parentDeptMr,
    site.district,
    site.districtMr,
    site.email,
    site.phone,
  ].join(' ')
  if (haystackIncludes(siteBlob, q)) {
    add({
      id: 'site-info',
      category: t('search.catPages'),
      title: locale === 'mr' ? site.nameMr : site.name,
      snippet: locale === 'mr' ? site.taglineMr : site.tagline,
      to: '/contact',
    })
  }

  for (const person of hospitalStaff) {
    const name = locale === 'mr' ? person.nameMr : person.name
    const title = locale === 'mr' ? person.titleMr : person.title
    const blob = `${name} ${title} ${person.phone} ${person.email} ${person.info} ${person.infoMr}`
    if (haystackIncludes(blob, q)) {
      add({
        id: `staff-${person.id}`,
        category: t('search.catStaff'),
        title: `${name} — ${title}`,
        snippet: locale === 'mr' ? person.infoMr : person.info,
        to: '/staff',
      })
    }
  }

  for (const doc of doctors) {
    const title = locale === 'mr' ? doc.titleMr : doc.title
    const bio = locale === 'mr' ? doc.bioMr : doc.bio
    const dept = getDepartmentName(doc.departmentId, locale)
    const blob = `${doc.name} ${title} ${bio} ${dept} ${doc.languages.join(' ')}`
    if (haystackIncludes(blob, q)) {
      add({
        id: `dr-${doc.id}`,
        category: t('search.catDoctors'),
        title: doc.name,
        snippet: `${title} · ${dept}`,
        to: `/doctors/${doc.id}`,
      })
    }
  }

  for (const dep of departments) {
    const copy = getDepartmentCopy(dep, locale)
    const blob = `${copy.name} ${copy.summary} ${dep.services.join(' ')} ${dep.head} ${dep.waitTime}`
    if (haystackIncludes(blob, q)) {
      add({
        id: `dept-${dep.id}`,
        category: t('search.catDepartments'),
        title: copy.name,
        snippet: copy.summary,
        to: `/departments/${dep.slug}`,
      })
    }
  }

  for (const img of hospitalGallery) {
    const alt = locale === 'mr' ? img.altMr : img.alt
    const cap = locale === 'mr' ? img.captionMr ?? img.caption : img.caption ?? img.captionMr
    const blob = `${alt} ${cap ?? ''}`
    if (haystackIncludes(blob, q)) {
      add({
        id: `gal-${img.id}`,
        category: t('search.catGallery'),
        title: cap ?? alt,
        snippet: alt,
        to: '/gallery',
      })
    }
  }

  for (const n of newsItems) {
    const title = locale === 'mr' ? n.titleMr : n.title
    const ex = locale === 'mr' ? n.excerptMr : n.excerpt
    const cat = locale === 'mr' ? n.categoryMr : n.category
    const blob = `${title} ${ex} ${cat}`
    if (haystackIncludes(blob, q)) {
      add({
        id: `news-${n.id}`,
        category: t('search.catNews'),
        title,
        snippet: ex,
        to: '/news',
      })
    }
  }

  for (const s of schemeItems) {
    const title = t(`schemes.items.${s.id}.title`)
    const desc = t(`schemes.items.${s.id}.desc`)
    if (haystackIncludes(`${title} ${desc}`, q)) {
      add({
        id: `scheme-${s.id}`,
        category: t('search.catSchemes'),
        title,
        snippet: desc,
        to: '/schemes',
      })
    }
  }

  for (const d of documentEntries) {
    const title = locale === 'mr' ? d.titleMr : d.title
    const cat = t(`documentsPage.categories.${d.cat}`)
    if (haystackIncludes(`${title} ${cat}`, q)) {
      add({
        id: `doc-${d.id}`,
        category: t('search.catDocuments'),
        title,
        snippet: cat,
        to: '/documents',
      })
    }
  }

  for (const h of helplineItems) {
    const label = t(`helplines.${h.labelKey}`)
    if (haystackIncludes(`${label} ${h.number}`, q)) {
      add({
        id: `helpline-${h.id}`,
        category: t('search.catHelplines'),
        title: `${h.number} — ${label}`,
        snippet: label,
        to: '/emergency',
      })
    }
  }

  for (const link of importantLinks) {
    const label = t(`links.${link.labelKey}`)
    if (haystackIncludes(`${label} ${link.href}`, q)) {
      add({
        id: `link-${link.labelKey}`,
        category: t('search.catLinks'),
        title: label,
        snippet: link.href,
        to: link.href.startsWith('http') ? link.href : '/',
      })
    }
  }

  return hits
}
