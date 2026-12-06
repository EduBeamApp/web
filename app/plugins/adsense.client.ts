/**
 * AdSense auto ads, as on the VitePress docs. Auto ads scan the page only once, when their script
 * loads. The home pages, in every language, are excluded in AdSense and never load the script, so a
 * reader who came in through one would have gone through the whole visit without ads. Leaving a
 * home page for any other page is therefore a full page load, which loads the script there. Coming
 * back to a home page is one too, so the ads of the page the reader left don't stay on screen.
 * Every other navigation, between two pages with ads or between home pages, stays client-side.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const client = useRuntimeConfig().public.adsenseClient
  if (!client) return

  const router = useRouter()
  const routeBaseName = useRouteBaseName()
  const isHome = (route: Parameters<typeof routeBaseName>[0]): boolean => routeBaseName(route) === 'index'

  // Only once the page has mounted: the navigation that hydrates it comes from an unnamed copy of
  // the same URL, which reads as not a home page and would reload the home page forever.
  nuxtApp.hooks.hookOnce('app:mounted', () => {
    router.beforeEach((to, from) => {
      if (isHome(to) === isHome(from)) return true
      window.location.assign(router.resolve(to).href)
      return false
    })
  })

  onNuxtReady(() => {
    if (isHome(router.currentRoute.value)) return
    const script = document.createElement('script')
    script.async = true
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`
    script.crossOrigin = 'anonymous'
    document.head.appendChild(script)
  })
})
