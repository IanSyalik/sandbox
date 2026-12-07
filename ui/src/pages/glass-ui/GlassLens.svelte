<script lang="ts">
  // The sliding glass lens of a segmented control: put it first in a container marked
  // `data-glass-host` whose options carry role="radio" (or "tab") and whose selected option holds
  // the flat highlight (`data-glass-highlight`). Svelte's side of lib/glass-lens.ts (Liquid Glass
  // UI's GlassLens, MIT). GlassTabs is built on it.
  import {untrack} from 'svelte'
  import {ensureGlassStyles} from './lib/glass-layer'
  import {mountGlassLens, type GlassLensHandle} from './lib/glass-lens'

  interface Props {
    /** The selected value: any change slides the lens. `null` = nothing selected. */
    value: string | number | null
    disabled?: boolean
  }

  let {value, disabled = false}: Props = $props()

  let canvas: HTMLCanvasElement
  let lens: GlassLensHandle | null = null

  $effect(() => {
    const off = disabled
    ensureGlassStyles()
    lens = untrack(() => mountGlassLens(canvas, off))
    return () => {
      lens?.destroy()
      lens = null
    }
  })

  // After the new selection is on the page, the lens travels to it (as upstream's effect on `value`).
  $effect(() => {
    void value
    untrack(() => lens?.sync(true))
  })
</script>

<canvas
  bind:this={canvas}
  aria-hidden="true"
  style="position: absolute; z-index: 30; max-width: none; pointer-events: none; width: 0; height: 0;"
></canvas>
