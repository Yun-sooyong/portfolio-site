import type { Portfolio, ProjectShot } from '../../domain/portfolio'
import { projectLinkItems } from '../../domain/links'
import { ObfuscatedEmail } from '../../ui/ObfuscatedEmail'
import './doc.css'

/** 쪽 수. 고정 4쪽 + 화면 모음 쪽. 아래 shotPages 와 맞춘다. */
const DOC_PAGES = 7
const shortLabel = { github: 'GitHub', demo: '데모', notion: '노션' } as const
const host = (url: string) => url.replace(/^https:\/\//, '')


function Page({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <section className="doc-pg" aria-label={`${n}쪽`}>
      <div className="doc-pg-body">{children}</div>
      <p className="doc-pg-no">윤수용 · 포트폴리오 {n}/{DOC_PAGES}</p>
    </section>
  )
}

function LinkList({ items }: { items: ReturnType<typeof projectLinkItems> }) {
  return (
    <span className="doc-links">
      {items.map((l) => (
        <a key={l.kind} href={l.url}>
          {shortLabel[l.kind]}
        </a>
      ))}
    </span>
  )
}

/** 다운로드용 포트폴리오 PDF 원본(A4, 7쪽). 내용 파일을 읽는다. scripts/make-pdf.mjs 가 이 쪽을 PDF로 찍는다. */
export function DocSheet({ data }: { data: Portfolio }) {
  const { profile, background, skillGroups, projects, aiProjects, contact, highlights, home } = data
  const lastLine = home.headline.length - 1
  const shotItems = [...projects, ...aiProjects]
    .filter((p) => p.shot)
    .map((p) => ({ name: p.name, shot: p.shot as ProjectShot, links: projectLinkItems(p) }))
  const shotPages = [0, 2].map((i) => shotItems.slice(i, i + 2)).filter((g) => g.length > 0)
  const lastShot = shotItems[4]
  const details = background.trainings[0]?.details ?? []

  return (
    <main className="print-page doc-page" id="main" tabIndex={-1}>
      <Page n={1}>
        <header className="doc-cover">
          <p className="doc-eyebrow">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="doc-contact">
            <ObfuscatedEmail user={contact.email.user} domain={contact.email.domain} />
            {' / '}
            GitHub {host(contact.github)}
            {contact.site ? ` / ${host(contact.site)}` : ''}
          </p>
        </header>
        <p className="doc-headline">
          {home.headline.map((line, i) => (
            <span key={line} className={i === lastLine ? 'doc-mark' : undefined}>
              {line}
              {i < lastLine ? <br /> : null}
            </span>
          ))}
        </p>
        <div className="doc-intro">
          {profile.intro.slice(0, -1).map((t) => (
            <p key={t}>{t}</p>
          ))}
          {details.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </Page>

      <Page n={2}>
        <h2>강점</h2>
        <ul className="doc-strengths">
          {profile.strengths.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <span>{s.evidence}</span>
            </li>
          ))}
        </ul>
        <h2>성과 숫자</h2>
        <ul className="doc-highlights">
          {highlights.map((h) => (
            <li key={h.id}>
              <p className="doc-hl-value">
                {h.value}
                {h.unit ? <span> {h.unit}</span> : null}
              </p>
              <p className="doc-hl-caption">{h.caption}</p>
            </li>
          ))}
        </ul>
      </Page>

      <Page n={3}>
        <h2>기술</h2>
        <dl className="doc-skills">
          {skillGroups.map((g) => (
            <div key={g.title} className="doc-skill-group">
              <dt>{g.title}</dt>
              <dd>
                <ul>
                  {g.skills.map((s) => (
                    <li key={s.techs.map((t) => t.name).join('/')}>
                      <strong>{s.printName ?? s.techs.map((t) => t.name).join(' / ')}.</strong> {s.can}
                      {s.lacks ? ` 부족한 점: ${s.lacks}` : ''}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Page>

      <Page n={4}>
        <h2>팀 프로젝트</h2>
        <table className="doc-table">
          <thead>
            <tr>
              <th>프로젝트</th>
              <th>기간·인원</th>
              <th>설명</th>
              <th>맡은 일</th>
              <th>링크</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <th scope="row">{p.name}</th>
                <td>{p.period}</td>
                <td>{p.summary}</td>
                <td className="doc-small">{p.role}</td>
                <td>
                  <LinkList items={projectLinkItems(p)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>AI로 만든 프로젝트</h2>
        <table className="doc-table">
          <thead>
            <tr>
              <th>프로젝트</th>
              <th>기간</th>
              <th>설명</th>
              <th>성과</th>
              <th>링크</th>
            </tr>
          </thead>
          <tbody>
            {aiProjects.map((p) => (
              <tr key={p.id}>
                <th scope="row">{p.name}</th>
                <td>{p.period}</td>
                <td>{p.summary}</td>
                <td className="doc-small">
                  <ul>
                    {p.impact.slice(0, 2).map((r) => (
                      <li key={r.label}>
                        {r.value} {r.label}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>
                  <LinkList items={projectLinkItems(p)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Page>

      {shotPages.map((group, i) => (
        <Page key={i} n={5 + i}>
          <h2>화면 모음</h2>
          <div className={`doc-shots doc-shots-${group.length}`}>
            {group.map((x) => (
              <figure key={x.name} className="doc-shot">
                <img src={x.shot.src} alt={x.shot.alt} width={x.shot.width} height={x.shot.height} />
                <figcaption>
                  <strong>{x.name}</strong> {x.shot.caption}
                  <span className="doc-shot-links">
                    <LinkList items={x.links} />
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Page>
      ))}

      <Page n={7}>
        {lastShot ? (
          <>
            <h2>화면 모음</h2>
            <figure className="doc-shot-side">
              <img src={lastShot.shot.src} alt={lastShot.shot.alt} width={lastShot.shot.width} height={lastShot.shot.height} />
              <figcaption>
                <strong>{lastShot.name}</strong>
                <span>{lastShot.shot.caption}</span>
                <LinkList items={lastShot.links} />
              </figcaption>
            </figure>
          </>
        ) : null}
        <h2>이력</h2>
        <ul className="doc-career">
          {background.careers.map((c) => (
            <li key={c.org}>
              <strong>{c.org}</strong> {c.role}, {c.period}. {c.summary}
            </li>
          ))}
          {background.educations.map((e) => (
            <li key={e.school}>
              <strong>{e.school}</strong> {e.major}, {e.period}
            </li>
          ))}
          {background.trainings.map((t) => (
            <li key={t.name}>
              <strong>{t.name}</strong> {t.org}, {t.period}. {t.summary} 배운 기술: {t.stack.join(', ')}.
              {t.study ? ` 스터디: ${t.study}` : ''}
            </li>
          ))}
          <li>
            <strong>자격증</strong>{' '}
            {background.certificates.map((c) => `${c.name}(${c.date}${c.status ? `, ${c.status}` : ''})`).join(', ')}
          </li>
        </ul>
      </Page>
    </main>
  )
}
