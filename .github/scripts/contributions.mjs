import {readFileSync, writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

function render(doc, zh, prs) {
  // Keep hand-written descriptions. Only append new merges and refresh totals.
  const links = s => [...s.matchAll(/href="https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/pull\/(\d+)">#/g)]
    .map(m => m[1].toLowerCase() + '/' + m[2])
  const seen = new Set(links(doc))
  const owners = new Set([...doc.matchAll(/avatars\.githubusercontent\.com\/u\/(\d+)\?[^"]+" width="40" alt="([^"]+)"/g)].map(m => m[2].toLowerCase()))
  const wall = doc.match(/<!-- avatars:start -->\n<p align="center">\n([\s\S]*?)\n<\/p>\n<!-- avatars:end -->/)
  if (!wall || !doc.includes('<!-- new-projects -->')) throw Error('Missing profile markers')
  const icons = wall[1].match(/<a href="[^"]+"><img [^>]+><\/a>/g)
  if (icons.length !== owners.size) throw Error('Inconsistent avatar wall')
  const ids = new Set(prs.map(p => p.slug.toLowerCase() + '/' + p.number))
  if (ids.size !== prs.length || [...seen].some(k => !ids.has(k))) throw Error('Search missing known PRs or returned duplicates')
  for (const { slug, number, ownerId, title } of prs) {
    const key = slug.toLowerCase() + '/' + number
    if (seen.has(key)) continue
    const [owner, name] = slug.split('/')
    const url = 'https://github.com/' + slug
    const anchor = '<a href="' + url + '/pull/' + number + '">#' + number + '</a>'
    const cell = '<td><b><a href="' + url + '">'
    const pos = doc.toLowerCase().indexOf(cell.toLowerCase(), doc.indexOf('<!-- new-projects -->'))
    if (pos >= 0) {
      const end = doc.indexOf('<br>', pos)
      if (end < pos || end > doc.indexOf('</td>', pos)) throw Error('Unexpected PR row')
      doc = doc.slice(0, end) + ' · ' + anchor + doc.slice(end)
    } else {
      if (!Number.isSafeInteger(ownerId) || ownerId <= 0) throw Error('Missing avatar ID')
      const icon = w => '<a href="' + url + '"><img src="https://avatars.githubusercontent.com/u/' + ownerId +
        '?v=4&amp;s=120" width="' + w + '" alt="' + owner + '" title="' + name + '"></a>'
      if (!owners.has(owner.toLowerCase())) {
        owners.add(owner.toLowerCase())
        icons.push(icon(40))
      }
      const label = zh ? '其他開源專案' : 'More open source projects'
      const head = '### ' + label + '　<sup>'
      if (!doc.includes(head)) doc = doc.replace('<!-- new-projects -->', '<!-- new-projects -->\n\n' + head + '0</sup>\n\n<table>\n</table>')
      const start = doc.indexOf('<table>', doc.indexOf(head)) + 7
      // Render upstream titles as plain text, never as markup.
      const safe = title.replace(/[\s\u0000-\u001f\u202a-\u202e\u2066-\u2069]+/gu, ' ').trim()
        .replace(/[&<>"'@]/g, ch => '&#' + ch.charCodeAt(0) + ';')
      const row = '\n<tr>\n<td width="68" align="center" valign="middle">' + icon(40) +
        '</td>\n' + cell + name + '</a></b>　' + anchor + '<br>' + safe + '</td>\n</tr>'
      doc = doc.slice(0, start) + row + doc.slice(start)
    }
    seen.add(key)
  }
  const actual = links(doc)
  if (actual.length !== ids.size || actual.some(k => !ids.has(k))) throw Error('PR list mismatch')
  const repos = new Set(actual.map(k => k.split('/').slice(0, 2).join('/'))).size
  const grid = []
  const columns = Math.ceil(icons.length / Math.ceil(icons.length / 15))
  for (let i = 0; i < icons.length; i += columns) grid.push(icons.slice(i, i + columns).join(' &nbsp; '))
  const newest = new Date(Math.max(...prs.map(p => Date.parse(p.merged))) + 28800000)
  const date = new Intl.DateTimeFormat(zh ? 'zh-TW' : 'en-US', {dateStyle:'long',timeZone:'UTC'}).format(newest)
  const result = doc.replace(wall[1], grid.join('\n<br>\n'))
    .replace(/\d+(?= (?:merged PRs|筆已合併 PR))/, String(actual.length))
    .replace(/\d+(?= (?:public projects|個外部公開專案))/, String(repos))
    .replace(/(### [^\n]+　<sup>)[^<]+(<\/sup>\n\n<table>[\s\S]*?<\/table>)/g, (_, a, b) => {
      const n = links(b).length
      return a + n + (zh ? ' 筆 PR' : n === 1 ? ' PR' : ' PRs') + b
    })
    .replace(/<sub>(?:Public merges through |公開合併紀錄整理至 |Latest merge |最近合併 ).*? · <a href=/, '<sub>' + (zh ? '最近合併 ' : 'Latest merge ') + date + ' · <a href=')
  if (!result.includes(actual.length + (zh ? ' 筆已合併 PR' : ' merged PRs')) ||
      !result.includes(repos + (zh ? ' 個外部公開專案' : ' public projects'))) throw Error('Missing totals')
  return result
}

const account = 'and910805'
const paths = ['README.md', 'README.zh-TW.md']
const before = paths.map(p => readFileSync(p, 'utf8'))
async function get(path) {
  const res = await fetch('https://api.github.com/' + path, {
    headers: {Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + process.env.GH_TOKEN},
    signal: AbortSignal.timeout(30000)
  })
  if (!res.ok) throw Error('GitHub API responded ' + res.status)
  return res.json()
}

async function collect() {
  const prs = []
  const query = 'is:pr is:merged is:public author:' + account + ' -user:' + account
  for (let page = 1; ; page++) {
    const params = new URLSearchParams({q:query, sort:'created', order:'asc', per_page:100, page})
    const data = await get('search/issues?' + params)
    if (data.incomplete_results || data.total_count > 1000 || !data.items.length) throw Error('Incomplete search')
    for (const item of data.items) {
      const match = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/pull\/(\d+)$/.exec(item.html_url)
      if (!match || item.user.login.toLowerCase() !== account || match[1].split('/')[0].toLowerCase() === account ||
          !item.pull_request?.merged_at || item.number !== Number(match[2])) throw Error('Unexpected PR metadata')
      const slug = match[1]
      const pr = {slug, number:item.number, merged:item.pull_request.merged_at, title:item.title}
      if (!before.every(doc => doc.includes('href="' + item.html_url + '">#'))) {
        const repo = await get('repos/' + slug)
        if (repo.private || repo.visibility !== 'public' || repo.full_name !== slug) throw Error('Expected public repository')
        pr.ownerId = repo.owner.id
      }
      prs.push(pr)
    }
    if (prs.length === data.total_count) break
    if (page >= 10 || data.items.length < 100) throw Error('Search changed during pagination')
  }
  return prs.sort((a,b) => a.merged.localeCompare(b.merged))
}

const prs = await collect()
const after = before.map((doc, i) => render(doc, Boolean(i), prs))
for (const [i, doc] of after.entries()) assert.equal(render(doc, Boolean(i), prs), doc)
for (const [i, path] of paths.entries()) if (after[i] !== before[i]) writeFileSync(path, after[i])
console.log('Verified ' + prs.length + ' merged external public PRs.')
