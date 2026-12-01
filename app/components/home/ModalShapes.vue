<script setup lang="ts">
import type { ModalSolver } from '@edubeam/fem'
import { modelFromSolver, StructurePlot, type PlotLayer, type PlotModel } from '@edubeam/plot'
import { buildExampleModal, examples } from '~/lib/examples'

/**
 * The modal analysis on the home page: the app's two-storey shear frame, solved for its modes on
 * this page by the same ModalSolver the app runs, with a mode bar like the app's to step through
 * them, and the link that opens it in the app's modal analysis.
 */
const { t } = useI18n()
const { openUrl, numberFormat, units } = useLiveModel()

const shearFrame = examples.find((e) => e.id === 'shearFrame')!
// Solved during setup, so the server renders the figure and the page never jumps when it loads
const modal: ModalSolver = buildExampleModal(shearFrame)!
const modes = modal.modes

const LAYERS: readonly PlotLayer[] = ['members', 'supports', 'loads', 'w']
const index = ref(0)
const model = computed((): PlotModel => modelFromSolver(modal, { mode: index.value }))
const mode = computed(() => modes[index.value])
const step = (by: -1 | 1) => (index.value = (index.value + by + modes.length) % modes.length)

const format = (value: number | undefined) => (value === undefined ? '' : numberFormat.value.format(value))
const link = computed(() => openUrl(modal, showMasses(), 'modal'))
</script>

<template>
  <figure class="live not-prose">
    <div class="live-canvas">
      <div class="live-stage px-3 py-2">
        <StructurePlot
          :model="model"
          :layers="LAYERS"
          :reserve="LAYERS"
          :max-height="380"
          :width="640"
          :number-format="numberFormat"
          :units="units"
          :displacement-values="false"
          :hover="false"
          :title="t('examples.items.shearFrame.title')"
          class="w-full"
        />
      </div>
      <!-- The app's mode bar: which mode, and how fast it swings -->
      <div class="live-controls">
        <div class="flex items-center gap-1">
          <button type="button" class="mode-step" :aria-label="t('home.modal.prevMode')" :title="t('home.modal.prevMode')" @click="step(-1)">
            <Icon name="lucide:chevron-left" class="size-4" />
          </button>
          <span class="min-w-[8.5rem] text-center text-sm font-medium text-ink" aria-live="polite">
            {{ t('home.modal.modeOf', { n: index + 1, count: modes.length }) }}
          </span>
          <button type="button" class="mode-step" :aria-label="t('home.modal.nextMode')" :title="t('home.modal.nextMode')" @click="step(1)">
            <Icon name="lucide:chevron-right" class="size-4" />
          </button>
        </div>
        <dl class="mode-values">
          <div><dt><i>f</i> =</dt><dd>{{ format(mode?.frequency) }} Hz</dd></div>
          <div><dt><i>T</i> =</dt><dd>{{ format(mode?.period) }} s</dd></div>
          <div><dt><i>ω</i> =</dt><dd>{{ format(mode?.omega) }} rad/s</dd></div>
        </dl>
      </div>
    </div>
    <figcaption class="live-caption">
      <span>{{ t('home.modal.caption') }}</span>
      <a :href="link" target="_blank" rel="noopener" class="live-open">
        {{ t('components.openInApp') }}
        <Icon name="lucide:arrow-up-right" class="size-3.5" />
      </a>
    </figcaption>
  </figure>
</template>

<style scoped>
.mode-step {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--rule);
  border-radius: 0.5rem;
  background: var(--paper);
  color: var(--ink);
  transition: background-color 0.18s ease;
}
.mode-step:hover {
  background: var(--mist);
}
.mode-step:focus-visible {
  outline: 2px solid var(--brand);
  outline-offset: 2px;
}

.mode-values {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}
.mode-values > div {
  display: flex;
  gap: 0.35rem;
}
.mode-values dt {
  color: var(--muted);
}
.mode-values dt i {
  font-family: 'KaTeX_Math', Georgia, serif;
}
.mode-values dd {
  color: var(--ink);
}
</style>
