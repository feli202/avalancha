// Controles sobre la pantalla que se ve ahora (una página de Playwright con el juego): los usan revisar-capa4.mjs y capturas-pulido.mjs.

/** Lo que está mal en lo que se ve ahora. */
export const revisar = (p) => p.evaluate(() => {
  const r = [], corto = (t) => `"${t.trim().replace(/\s+/g, ' ').slice(0, 34)}"`, clase = (el) => `${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}`.replace(/ ?s(velte)?-\w+/g, '')
  const d = document.documentElement; if (d.scrollHeight > innerHeight + 1 || d.scrollWidth > innerWidth + 1) r.push('la página scrollea')
  const modal = [...document.querySelectorAll('[role=dialog], dialog[open]')].at(-1), textos = []
  // La Arena sigue dibujada debajo de las otras pantallas: se mira solo la de arriba y la barra de capas.
  const raiz = modal ?? document.elementsFromPoint(innerWidth / 2, innerHeight / 2).map((x) => x.closest('.supernova, main')).find(Boolean) ?? document.body, barra = modal ? null : document.querySelector('nav.capas')
  const ve = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  for (const cual of new Set([raiz, raiz.contains(barra) ? raiz : barra ?? raiz])) for (const w = document.createTreeWalker(cual, NodeFilter.SHOW_TEXT); w.nextNode();) {
    const n = w.currentNode, el = n.parentElement
    if (!n.data.trim() || !ve(el) || el.closest('details, .sr, .avisos, script, style, title')) continue
    const g = document.createRange(); g.selectNodeContents(n); let c = g.getBoundingClientRect(); if (c.width < 2 || c.height < 2) continue
    let recorte = null, dentro = true
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const e = getComputedStyle(a); if (e.overflow === 'visible' || a.tagName === 'svg') continue
      const k = a.getBoundingClientRect(), rueda = /auto|scroll/.test(e.overflowY + e.overflowX)
      if (c.bottom < k.top + 2 || c.top > k.bottom - 2 || c.right < k.left + 2 || c.left > k.right - 2) { dentro = false; break }
      if (!rueda && !recorte && (c.right > k.right + 1.5 || c.left < k.left - 1.5 || c.bottom > k.bottom + 3 || c.top < k.top - 3)) recorte = a
      if (rueda) c = { left: Math.max(c.left, k.left), right: Math.min(c.right, k.right), top: Math.max(c.top, k.top), bottom: Math.min(c.bottom, k.bottom) }
    }
    if (!dentro) continue
    if (recorte || c.right > innerWidth + 1 || c.left < -1 || c.bottom > innerHeight + 1 || c.top < -1) { if (!el.closest('.cifra')) r.push(`se corta ${corto(n.data)} (${clase(el)})`) }
    const px = parseFloat(getComputedStyle(el).fontSize); if (px < 10) r.push(`letra de ${px} px ${corto(n.data)}`)
    if (getComputedStyle(el).clipPath !== 'none') continue // solo para lectores de pantalla
    // Renglón por renglón (un texto de varios puede empezar en la mitad del anterior), y solo la tinta, sin el aire.
    for (const l of g.getClientRects()) {
      const m = (l.top + l.bottom) / 2; if (l.width > 2 && m > c.top && m < c.bottom) textos.push({ el, t: n.data, c: { left: Math.max(c.left, l.left), right: Math.min(c.right, l.right), top: m - 0.36 * px, bottom: m + 0.36 * px } })
    }
  }
  textos.forEach((a, i) => textos.slice(i + 1).forEach((o) => {
    const x = Math.min(a.c.right, o.c.right) - Math.max(a.c.left, o.c.left), y = Math.min(a.c.bottom, o.c.bottom) - Math.max(a.c.top, o.c.top)
    const ficha = '.placa.vacio.ficha' // la ficha del desglose es opaca y va encima de la escena
    if (x > 2 && y > 1 && a.el !== o.el && !a.el.closest(ficha) === !o.el.closest(ficha)) r.push(`se pisan ${corto(a.t)} (${clase(a.el)}) y ${corto(o.t)} (${clase(o.el)})`)
  }))
  for (const el of raiz.querySelectorAll('button, input, a, label')) {
    if (!ve(el) || el.closest('details, .sr, .avisos')) continue
    const c = el.getBoundingClientRect(); if (c.width < 4) continue
    const x = c.left + c.width / 2, y = c.top + c.height / 2
    // Lo que quedó scrolleado afuera de su caja no está tapado: se llega corriéndola.
    let caja = el.parentElement; while (caja && !/auto|scroll/.test(getComputedStyle(caja).overflowY + getComputedStyle(caja).overflowX)) caja = caja.parentElement
    const k = caja?.getBoundingClientRect(); if (k && (x < k.left || x > k.right || y < k.top || y > k.bottom)) continue
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) { if (!el.closest('ul, .lista, [class*=caja]')) r.push(`afuera ${clase(el)} ${corto(el.textContent)}`); continue }
    const arriba = document.elementFromPoint(x, y)
    if (arriba && !el.contains(arriba) && !arriba.contains(el) && arriba.tagName !== 'CANVAS' && !(el.matches('.rayo') && arriba.closest('.placa.vacio.ficha')) && !el.contains(arriba.closest('label'))) r.push(`tapado ${clase(el)} ${corto(el.textContent || el.ariaLabel || '')} por ${clase(arriba)}`)
  }
  for (const c of document.querySelectorAll('canvas')) if (c.getContext('webgl2')?.isContextLost?.()) r.push('una escena perdió el contexto')
  return r
})

/** Controles táctiles de menos de 44×44 px. Se mide lo que de verdad responde al dedo (elementFromPoint desde el centro), así cuentan los ::before y ::after que agrandan. */
export const zonas = (p) => p.evaluate(() => {
  const MIN = 44, r = new Map(), clase = (el) => `${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}`.replace(/ ?s(velte)?-\w+/g, '')
  const modal = [...document.querySelectorAll('[role=dialog], dialog[open]')].at(-1)
  for (const el of (modal ?? document).querySelectorAll('button, a[href], input, select, summary, [role=button], [role=tab], [role=slider]')) {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest('[inert], .sr') || getComputedStyle(el).pointerEvents === 'none') continue
    const dueno = el.closest('label') ?? el, k = el.getBoundingClientRect(), x = k.left + k.width / 2, y = k.top + k.height / 2
    const toca = (a, o) => { const q = document.elementFromPoint(a, o); return !!q && (dueno.contains(q) || q.closest('label')?.control === el) }
    if (k.width < 2 || !toca(x, y)) continue // tapado o scrolleado afuera: lo dice revisar()
    const lado = (dx, dy) => { let n = 0; while (n < MIN && toca(x + dx * (n + 1), y + dy * (n + 1))) n++; return n }
    const w = lado(1, 0) + lado(-1, 0) + 1, h = lado(0, 1) + lado(0, -1) + 1
    // Medio salido de una caja que scrollea: se mide entero cuando se lo trae.
    let caja = el.parentElement; while (caja && !/auto|scroll/.test(getComputedStyle(caja).overflowY + getComputedStyle(caja).overflowX)) caja = caja.parentElement
    const c = caja?.getBoundingClientRect(); if (c && (k.top < c.top || k.bottom > c.bottom || k.left < c.left || k.right > c.right)) continue
    if (w < MIN - 1 || h < MIN - 1) { const q = `zona de ${w}×${h} px: ${clase(el)}`; r.set(q, [...(r.get(q) ?? []), (el.ariaLabel || el.textContent || el.getAttribute('aria-labelledby') || '').trim().replace(/\s+/g, ' ').slice(0, 26)]) }
  }
  return [...r].map(([q, t]) => `${q} "${t[0]}"${t.length > 1 ? ` y ${t.length - 1} más` : ''}`)
})
