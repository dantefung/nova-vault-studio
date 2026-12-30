/**
 * Zero-dependency seeded property-based testing toolkit (Mulberry32 PRNG).
 */

export function mulberry32(seed = 0x5eed1234) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const gen = {
  int: (min, max) => (rng) => min + Math.floor(rng() * (max - min + 1)),
  bool: () => (rng) => rng() < 0.5,
  pick: (arr) => (rng) => arr[Math.floor(rng() * arr.length)],
  chars: (alphabet, min = 1, max = 16) => (rng) => {
    const len = min + Math.floor(rng() * (max - min + 1))
    let s = ''
    for (let i = 0; i < len; i++) s += alphabet[Math.floor(rng() * alphabet.length)]
    return s
  },
  ascii: (min = 1, max = 18) => gen.chars('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 _-./', min, max),
  slug: (min = 2, max = 12) => gen.chars('abcdefghijklmnopqrstuvwxyz0123456789-', min, max),
  cjk: (min = 1, max = 12) => gen.chars('知识库阅读体验专栏指南架构设计测试缓存性能优化钴蓝宣纸', min, max),
  array: (itemGen, min = 0, max = 6) => (rng) => {
    const len = min + Math.floor(rng() * (max - min + 1))
    return Array.from({ length: len }, () => itemGen(rng))
  },
  mixedText: (min = 1, max = 28) => (rng) => {
    const alpha = 'abcXYZ019 <>&"\'[]()_+-*/=中文测试指南知识库'
    const len = min + Math.floor(rng() * (max - min + 1))
    let s = ''
    for (let i = 0; i < len; i++) s += alpha[Math.floor(rng() * alpha.length)]
    return s
  },
  mdBlock: () => (rng) => {
    const kind = Math.floor(rng() * 6)
    if (kind === 0) return `${'#'.repeat(2 + Math.floor(rng() * 3))} ${gen.cjk(2, 6)(rng)} ${gen.slug(2, 6)(rng)}`
    if (kind === 1) return `段落 ${gen.cjk(3, 12)(rng)} **强调** \`code\` [链接](https://example.com/${gen.slug(2, 8)(rng)})`
    if (kind === 2) return `- ${gen.cjk(2, 8)(rng)}\n- ${gen.cjk(2, 8)(rng)}`
    if (kind === 3) return `> ${gen.cjk(3, 10)(rng)}`
    if (kind === 4) {
      const lang = ['bash', 'js', 'python', 'ts', ''][Math.floor(rng() * 5)]
      const n = 1 + Math.floor(rng() * 8)
      const lines = Array.from({ length: n }, (_, i) => `const x${i} = ${i}; // # fake heading`).join('\n')
      return `\`\`\`${lang}\n${lines}\n\`\`\``
    }
    return `| 列A | 列B |\n| --- | --- |\n| ${gen.cjk(1, 4)(rng)} | ${Math.floor(rng() * 99)} |`
  },
  mdDoc: () => (rng) => gen.array(gen.mdBlock(), 1, 8)(rng).join('\n\n'),
  dateLike: () => (rng) => {
    const k = Math.floor(rng() * 6)
    const y = 2018 + Math.floor(rng() * 12)
    const m = 1 + Math.floor(rng() * 12)
    const d = 1 + Math.floor(rng() * 28)
    const pad = (n) => String(n).padStart(2, '0')
    if (k === 0) return `${y}-${pad(m)}-${pad(d)}`
    if (k === 1) return `${y}年${m}月${d}日`
    if (k === 2) return `${y}年${m}月${d}日 ${pad(Math.floor(rng() * 24))}:${pad(Math.floor(rng() * 60))}`
    if (k === 3) return `${y}年`
    if (k === 4) return `"${y}/${pad(m)}/${pad(d)}"`
    return ['invalid', '', '2025年99月99日', '   ', 'null', 'TBD'][Math.floor(rng() * 6)]
  },
}

export function forAll(generator, predicate, { trials = 100, seed = 0x5eed1234 } = {}) {
  const rng = mulberry32(seed)
  for (let i = 0; i < trials; i++) {
    const sample = generator(rng)
    try {
      const res = predicate(sample, i)
      if (res === false) {
        throw new Error(`Property returned false on trial #${i} (seed=${seed}) with input: ${JSON.stringify(sample)}`)
      }
    } catch (err) {
      throw new Error(`Property failed on trial #${i} (seed=${seed})\nInput: ${JSON.stringify(sample)}\nCause: ${err?.message || err}`)
    }
  }
}
