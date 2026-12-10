/**
 * Whether ads show on each content page, by path, from its Markdown's `ads` front matter
 * (`ads: false` turns them off; pages without it have them). The AdSense plugin reads it on every
 * navigation, together with a Vue page's own `definePageMeta({ ads: false })`.
 */
export const usePageAdsState = () => useState<Record<string, boolean>>('page-ads', () => ({}))

/** Records a content page's `ads` front matter, again whenever the page shown changes. */
export function usePageAds(page: Ref<{ path: string; ads?: boolean } | null | undefined>): void {
  const state = usePageAdsState()
  watchEffect(() => {
    const p = page.value
    if (p) state.value[normalizePath(p.path)] = p.ads !== false
  })
}

/** Whether ads belong on this route: neither its Vue page nor its Markdown turns them off. */
export function adsAllowed(route: { path: string; meta: Record<string, unknown> }, state: Record<string, boolean>): boolean {
  return route.meta.ads !== false && state[normalizePath(route.path)] !== false
}

declare module '#app' {
  interface PageMeta {
    /** `false` keeps ads off this page */
    ads?: boolean
  }
}
