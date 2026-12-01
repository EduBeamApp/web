import { queryCollectionSearchSections } from '@nuxt/content/server'
import navigation from '~/data/navigation.json'

/**
 * `/search/cs.json`: every section of every page in one language - its heading, the headings above
 * it and its text - for the search box to index in the browser. Prerendered, one file a language.
 */
const CODES = Object.keys(navigation)

/** A section's path is `/cs/guide/x#anchor`; English pages have no prefix. */
const languageOf = (id: string) => {
  const first = /^\/([a-z]{2})(?=[/#]|$)/.exec(id)?.[1]
  return first && CODES.includes(first) ? first : 'en'
}

type Entry = { id: string; title: string; titles: string[]; content: string }

/**
 * Every language's sections, built once. Building them walks the whole collection in every language,
 * and the 22 files are prerendered at once: each building its own copy took gigabytes of memory.
 * In dev they are built afresh each time, so an edited page shows in the search.
 */
let byLanguage: Promise<Map<string, Entry[]>> | undefined

const build = async (event: Parameters<typeof queryCollectionSearchSections>[0]) => {
  const sections = await queryCollectionSearchSections(event, 'docs', { ignoredTags: ['style', 'script'] })
  const map = new Map<string, Entry[]>(CODES.map((code) => [code, []]))
  for (const s of sections) {
    if (s.content === undefined) continue
    map.get(languageOf(s.id))?.push({ id: s.id, title: s.title, titles: s.titles, content: s.content.slice(0, 1200) })
  }
  return map
}

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, 'file')?.replace(/\.json$/, '')
  if (!code || !CODES.includes(code)) throw createError({ statusCode: 404 })
  const sections = import.meta.prerender ? (byLanguage ??= build(event)) : build(event)
  return (await sections).get(code) ?? []
})
