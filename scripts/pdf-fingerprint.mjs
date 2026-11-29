// PDF 가 사이트 내용과 같은지 확인하는 지문을 만든다. make-pdf.mjs 와 시험이 함께 쓴다.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

/** 지문에 넣는 폴더와 파일. root 기준 상대 경로이다. */
export const FINGERPRINT_INPUTS = ['src/content', 'src/features/doc', 'src/domain', 'public/shots', 'scripts/make-pdf.mjs']

const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.css', '.md', '.txt', '.svg', '.html'])

function walk(abs, out) {
  const st = statSync(abs)
  if (st.isDirectory()) {
    for (const name of readdirSync(abs)) walk(join(abs, name), out)
  } else if (st.isFile()) {
    out.push(abs)
  }
}

/** 입력 파일의 상대 경로와 내용을 차례로 sha256 에 넣어 hex 문자열을 돌려준다. */
export function pdfFingerprint(root) {
  const files = []
  for (const input of FINGERPRINT_INPUTS) walk(join(root, input), files)
  const rels = files.map((f) => relative(root, f).split(sep).join('/')).sort()
  const hash = createHash('sha256')
  for (const rel of rels) {
    hash.update(`${rel}\n`)
    const buf = readFileSync(join(root, rel))
    const dot = rel.lastIndexOf('.')
    const isText = dot >= 0 && TEXT_EXT.has(rel.slice(dot))
    hash.update(isText ? Buffer.from(buf.toString('utf8').replace(/\r\n/g, '\n')) : buf)
    hash.update('\n')
  }
  return hash.digest('hex')
}
