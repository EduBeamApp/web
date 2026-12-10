/**
 * AdSense auto ads, as on the VitePress docs. A page turns ads off with `ads: false` in its Markdown
 * front matter or, for a Vue page, `definePageMeta({ ads: false })` (`usePageAds`); this is checked
 * on every navigation, once the new page has rendered: the address changes about a second before
 * the new page replaces the old one, and acting then would act on the old page.
 *
 * - The script loads on the first page the reader opens that has ads, whether by landing on it or
 *   by a client-side navigation. Auto ads scan the page only once, when their script loads.
 * - On a page without ads, the ads already placed are hidden (`html[data-ads-off]` in main.css) and
 *   ad requests pause; on the next page with ads they show and requests resume.
 */
type AdsQueue = unknown[] & { pauseAdRequests?: 0 | 1 }

export default defineNuxtPlugin((nuxtApp) => {
  const client = useRuntimeConfig().public.adsenseClient
  if (!client) return

  const router = useRouter()
  const pageAds = usePageAdsState()
  let loaded = false

  const load = (): void => {
    loaded = true
    const script = document.createElement('script')
    script.async = true
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`
    script.crossOrigin = 'anonymous'
    document.head.appendChild(script)
  }

  const apply = (): void => {
    const on = adsAllowed(router.currentRoute.value, pageAds.value)
    document.documentElement.toggleAttribute('data-ads-off', !on)
    const w = window as Window & { adsbygoogle?: AdsQueue }
    const queue = (w.adsbygoogle ??= [] as AdsQueue)
    queue.pauseAdRequests = on ? 0 : 1
    if (on && !loaded) load()
  }

  onNuxtReady(apply)
  nuxtApp.hook('page:finish', apply)
})
