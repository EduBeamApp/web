import type { Solver } from '@edubeam/fem'
import { KN_UNITS, type ResultLayer, type Units } from '@edubeam/plot'
import { encodeLayers, LAYER_LETTERS, serializeModel, type Layers } from '~/lib/share-link'

/** The app's view layer for each of the plot's result diagrams. */
const RESULT_LAYER = {
  N: 'showNormalForce',
  V: 'showShearForce',
  M: 'showBendingMoment',
  w: 'showDeformedShape',
} as const satisfies Record<ResultLayer, Layers[keyof Layers]>

/** Every layer off */
const noLayers = () => Object.fromEntries(Object.values(LAYER_LETTERS).map((key) => [key, false])) as Layers

/**
 * The app's `?show=` for a figure showing one result: that diagram with the supports, loads and
 * reactions, and nothing else, so the model opens looking as it does on the page; `labels` adds the
 * node and element numbers.
 */
export const showOnly = (result: ResultLayer, labels = false) => {
  const layers = noLayers()
  for (const key of [RESULT_LAYER[result], 'showReactions', 'showLoads', 'showSupports'] as const) layers[key] = true
  // A figure that names its nodes opens with the app's node and element numbers on, as the text uses them
  if (labels) layers.showNodeLabels = layers.showElementLabels = true
  return encodeLayers(layers)
}

/**
 * The app's `?show=` for a vibration figure: the masses (the app's loads layer shows them there) and the
 * supports; `labels` adds the node and element numbers. The mode shape has a switch of its own, on in a link.
 */
export const showMasses = (labels = false) =>
  encodeLayers({ ...noLayers(), showLoads: true, showSupports: true, showNodeLabels: labels, showElementLabels: labels })

/** Unit symbols where the page's language writes them in its own script: Russian pages write кН and кН·м */
const LOCAL_UNITS: Readonly<Record<string, Units>> = {
  ru: {
    force: { symbol: 'кН', scale: 1e-3 },
    moment: { symbol: 'кН·м', scale: 1e-3 },
    distributed: { symbol: 'кН/м', scale: 1e-3 },
    length: { symbol: 'м', scale: 1 },
    displacement: { symbol: 'мм', scale: 1e3 },
    rotation: { symbol: 'мрад', scale: 1e3 },
    temperature: { symbol: 'К', scale: 1 },
    mass: { symbol: 'кг', scale: 1 },
    massPerLength: { symbol: 'кг/м', scale: 1 },
  },
}

/**
 * What every live model on the site shares: numbers written the way the page's language writes
 * them (12,5 in Czech, 12.5 in English), and a link that opens the model in the app as it stands.
 */
export const useLiveModel = () => {
  const { locale } = useI18n()
  const { appLocale } = useDocsNav()

  // Hindi pages read results in Western digits, as the app shows them
  // Four significant digits, but never rounding off whole units (12 345 stays 12 345): solver noise
  // such as 39.998 reads 40, and a symmetric pair 25.3125 reads 25.31 on both sides
  const numberFormat = computed(
    () =>
      new Intl.NumberFormat(locale.value === 'hi' ? 'en' : locale.value, {
        maximumSignificantDigits: 4,
        maximumFractionDigits: 0,
        roundingPriority: 'morePrecision',
      })
  )

  /** The figures' unit symbols: kN and kNm, or the page's own script where it has one */
  const units = computed(() => LOCAL_UNITS[locale.value] ?? KN_UNITS)

  /**
   * The `?model=` share link the app reads, in the page's language; `show` picks what it displays, and
   * `analysis: 'modal'` opens it in the modal analysis (a link without it opens in the static one).
   */
  const openUrl = (solver: Solver, show?: string, analysis: 'static' | 'modal' = 'static') => {
    const model = encodeURIComponent(serializeModel(solver))
    const modal = analysis === 'modal' ? '&analysis=modal' : ''
    return `https://run.edubeam.app/?model=${model}&lang=${appLocale.value}${show ? `&show=${show}` : ''}${modal}`
  }

  return { numberFormat, units, openUrl }
}
