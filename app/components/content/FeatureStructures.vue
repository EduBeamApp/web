<script setup lang="ts">
import { defaultResultLayer, modelFromSolver, StructurePlot, type PlotLayer, type PlotModel } from '@edubeam/plot'
import { buildExampleModal, buildExampleSolver, examples } from '~/lib/examples'

/**
 * The app's own example models, solved live on one results sheet - hairlines between the cells,
 * no cards - each drawn compact by @edubeam/plot (one diagram, the extreme values) and opening in
 * EduBeam exactly as it is drawn here. A vibration example shows its masses and its first mode,
 * and opens in the app's modal analysis.
 */
const { t } = useI18n()
const { openUrl, numberFormat, units } = useLiveModel()

interface Tile {
  readonly model: PlotModel
  /** What a vibration example draws; a static one leaves it to the plot */
  readonly layers?: readonly PlotLayer[]
  readonly modal: boolean
  /** Opens the app showing what the tile shows */
  readonly link: string
}

const MODAL_LAYERS: readonly PlotLayer[] = ['members', 'supports', 'loads', 'w']

const tiles = shallowRef<Tile[]>([])
onMounted(() => {
  tiles.value = examples.map((example): Tile => {
    const modal = buildExampleModal(example)
    if (modal) {
      return {
        model: modelFromSolver(modal, { mode: 0 }),
        layers: MODAL_LAYERS,
        modal: true,
        link: openUrl(modal, showMasses(), 'modal'),
      }
    }
    const solver = buildExampleSolver(example)
    const model = modelFromSolver(solver)
    const result = defaultResultLayer(model)
    return { model, modal: false, link: openUrl(solver, result ? showOnly(result) : undefined) }
  })
})
</script>

<template>
  <ul class="sheet not-prose my-8 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="(example, i) in examples" :key="example.id">
      <a
        :href="tiles[i]?.link"
        target="_blank"
        rel="noopener"
        class="group flex h-full flex-col"
        :aria-label="t(`examples.items.${example.id}.title`)"
      >
        <div class="flex h-48 items-center px-3">
          <ClientOnly>
            <StructurePlot
              v-if="tiles[i]"
              :model="tiles[i].model"
              :layers="tiles[i].layers"
              :displacement-values="!tiles[i].modal"
              compact
              :height="180"
              :number-format="numberFormat"
              :units="units"
              class="w-full"
            />
          </ClientOnly>
        </div>
        <div class="flex flex-1 items-start justify-between gap-3 border-t border-rule px-4 py-3.5">
          <div class="min-w-0">
            <h3 class="font-medium text-ink transition-colors group-hover:text-brand">
              {{ t(`examples.items.${example.id}.title`) }}
            </h3>
            <p class="mt-1 text-sm leading-relaxed text-muted">{{ t(`examples.items.${example.id}.blurb`) }}</p>
          </div>
          <Icon
            name="lucide:arrow-up-right"
            class="mt-0.5 size-4 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          />
        </div>
      </a>
    </li>
  </ul>
</template>
