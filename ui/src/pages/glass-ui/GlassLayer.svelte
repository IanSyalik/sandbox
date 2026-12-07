<script lang="ts">
  // The glass of one host: a canvas that must be the host's FIRST child, the host marked
  // `data-glass-host`. Svelte's side of lib/glass-layer.ts (Liquid Glass UI's GlassLayer, MIT).
  import {untrack} from 'svelte'
  import {ensureGlassStyles, mountGlassLayer, type GlassLayerHandle, type GlassLayerProps} from './lib/glass-layer'

  let props: GlassLayerProps = $props()

  let canvas: HTMLCanvasElement
  let layer: GlassLayerHandle | null = null

  // What the glass is built with: a change rebuilds it (as the React effect's dependencies did).
  $effect(() => {
    const {material, backdrop, live, slack, except, trigger, disabled, swell, pull} = props
    ensureGlassStyles()
    layer = untrack(() => mountGlassLayer(canvas, {...props, material, backdrop, live, slack, except, trigger, disabled, swell, pull}, () => props))
    return () => {
      layer?.destroy()
      layer = null
    }
  })

  // What the glass reads on every frame: a change only redraws.
  $effect(() => {
    void [props.tint, props.blur, props.optics, props.restHeight, props.droplet]
    untrack(() => layer?.poke())
  })

  // A pulse plays when the value changes, never for the one the glass was mounted with.
  let lastPulse = untrack(() => props.pulse)
  $effect(() => {
    const pulse = props.pulse
    if (Object.is(pulse, lastPulse)) return
    lastPulse = pulse
    untrack(() => layer?.pulse())
  })

  // The droplet splitting off or melting in: the glass swells once.
  let lastDroplet = untrack(() => props.droplet ?? 'none')
  $effect(() => {
    const droplet = props.droplet ?? 'none'
    const from = lastDroplet
    lastDroplet = droplet
    if (from !== droplet && from !== 'none' && droplet !== 'none') untrack(() => layer?.nod())
  })
</script>

<canvas
  bind:this={canvas}
  aria-hidden="true"
  style="position: absolute; z-index: -1; max-width: none; pointer-events: none; width: 0; height: 0;"
></canvas>
