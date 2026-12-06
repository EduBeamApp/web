/**
 * AdSense auto ads, as on the VitePress docs. Auto ads scan the page only once, when their script
 * loads. The home pages, in every language, are excluded in AdSense, so the script loads on the
 * first page the reader opens that is not a home page, whether by landing on it or by a client-side
 * navigation from a home page. It loads only once that page has rendered: the address changes about
 * a second before the new page replaces the old one, and a script added then could scan the home page.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const client = useRuntimeConfig().public.adsenseClient
  if (!client) return

  const router = useRouter()
  const routeBaseName = useRouteBaseName()
  let loaded = false

  const load = (): void => {
    if (loaded || routeBaseName(router.currentRoute.value) === 'index') return
    loaded = true
    const script = document.createElement('script')
    script.async = true
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`
    script.crossOrigin = 'anonymous'
    document.head.appendChild(script)
  }

  onNuxtReady(load)
  nuxtApp.hook('page:finish', load)
})
