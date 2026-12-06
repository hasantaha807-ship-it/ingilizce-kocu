// cümlede hedef kelimenin geçtiği biçimi bulur
export function findGap(ex, lemma) {
  const parts = lemma.toLowerCase().split(' ')
  const forms = p => {
    const f = new Set([p, p + 's', p + 'es', p + 'ed', p + 'd', p + 'ing', p + 'er'])
    if (p.endsWith('y')) { f.add(p.slice(0, -1) + 'ies'); f.add(p.slice(0, -1) + 'ied') }
    if (p.endsWith('e')) f.add(p.slice(0, -1) + 'ing')
    const last = p[p.length - 1]
    if (/[bdgmnprt]/.test(last)) { f.add(p + last + 'ed'); f.add(p + last + 'ing') }
    const irr = { build: ['built'], meet: ['met'], hold: ['held'], pay: ['paid'], understand: ['understood'], find: ['found'] }
    for (const x of irr[p] || []) f.add(x)
    return [...f].sort((a, b) => b.length - a.length).join('|')
  }
  const rx = new RegExp('\\b(' + parts.map(forms).join(')\\s+(') + ')\\b', 'i')
  const m = ex.match(rx)
  if (!m) return null
  return { start: m.index, end: m.index + m[0].length, answer: m[0] }
}
