// Minimal JSON-with-comments helper. The "jsonc" 3.x package is ESM-only and
// cannot be loaded by this CommonJS project.
function stripComments(text: string): string {
  let out = ''
  let i = 0
  const n = text.length
  while (i < n) {
    const c = text[i]
    const next = text[i + 1]
    if (c === '"') {
      let j = i + 1
      while (j < n && text[j] !== '"') {
        j += text[j] === '\\' ? 2 : 1
      }
      out += text.slice(i, j + 1)
      i = j + 1
    } else if (c === '/' && next === '/') {
      while (i < n && text[i] !== '\n') i++
    } else if (c === '/' && next === '*') {
      const end = text.indexOf('*/', i + 2)
      i = end === -1 ? n : end + 2
    } else {
      out += c
      i++
    }
  }
  return out
}

export const jsonc = {
  parse: (text: string): any => JSON.parse(stripComments(text.replace(/^\uFEFF/, ''))),
  stringify: (value: any): string => JSON.stringify(value),
}
