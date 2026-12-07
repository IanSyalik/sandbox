<script lang="ts">
  // A range slider whose thumb is a white pill at rest and turns to clear glass while held: it
  // magnifies the track beneath it and squashes and stretches as it moves. Svelte version of
  // Liquid Glass UI's RangeSlider (MIT): the drawing and the drag are upstream's (lib/controls/glass).
  // What upstream takes from UI SDK's slider comes from a native <input type="range"> under the
  // glass: arrow keys and Page Up/Down, Home and End, the label, screen readers, forms (`name`).
  import type {Snippet} from 'svelte'
  import {untrack} from 'svelte'
  import {attachGlassCanvas, type GlassCanvas} from './glass-canvas'
  import {drawTrack} from './lib/controls/glass/draw'
  import {PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring} from './lib/controls/glass/physics'

  interface Props {
    value?: number
    onChange?: (value: number) => void
    min?: number
    max?: number
    step?: number
    label?: string
    /** Submits the value with the form around it under this name. */
    name?: string
    /** Follow the page (default) or force a look: the nearest data-theme decides. */
    theme?: 'light' | 'dark'
    /** Colour of the filled part of the track: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
    color?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
    startIcon?: Snippet
    endIcon?: Snippet
    showValue?: boolean
    /** At rest: 1 (default) = a flat white pill, 0 = clear glass. Held, it is always clear glass. */
    restFrost?: number
    refraction?: number
    dispersion?: number
    rimIntensity?: number
    magnification?: number
    motionStretch?: number
    motionSmoothing?: number
    pressSpeed?: number
    pressBounce?: number
  }

  let {
    value = $bindable(50),
    onChange,
    min = 0,
    max = 100,
    step = 1,
    label,
    name,
    theme,
    color,
    size = 'md',
    startIcon,
    endIcon,
    showValue = true,
    restFrost = 1,
    refraction = 37,
    dispersion = 0.12,
    rimIntensity = 0.55,
    magnification = 0,
    motionStretch = 3,
    motionSmoothing = 30,
    pressSpeed = PRESS.omega,
    pressBounce = 1 - PRESS.zeta
  }: Props = $props()

  // The hero slider's design units.
  const TRACK = 32
  const LENS = {w: 245, h: 120}
  const REST = {w: 132, h: 68}
  const PRESS_LEAD = 22
  const MARGIN = {x: 80, top: 80, bottom: 220}
  const trackHeights = {sm: 8, md: 12, lg: 18, xl: 26}

  const id = $props.id()
  let areaW = $state(0)
  const unit = $derived(trackHeights[size] / TRACK)
  const length = $derived(Math.max(areaW / unit, 1))
  const areaH = $derived(REST.h * unit + 8)
  const fraction = $derived(max > min ? saturate((value - min) / (max - min)) : 0)
  const optics = $derived({...sliderOptics, refraction, dispersion, rimIntensity, magnification})
  const iconSize = $derived(Math.max(14, trackHeights[size] + 4))

  const sim = {value: {x: untrack(() => fraction), v: 0} as Spring, press: {x: 0, v: 0} as Spring, stretch: 0, pressed: false}
  // One pointer at a time. `before`: the value the press found, put back if the browser takes the touch for a scroll before it has moved the thumb.
  let drag: {id: number, startX: number, startFraction: number, before: number, moved: boolean} | null = null

  function glassCenter() {
    const lens = pressedLens(sim.press.x, REST, LENS, restFrost, optics)
    const pc = saturate(sim.press.x)
    const inset = lens.hx * (1 - 0.44 * pc)
    return {lens, x: Math.min(length - inset, Math.max(inset, sim.value.x * length - PRESS_LEAD * pc))}
  }

  let canvas: HTMLCanvasElement
  let glass: GlassCanvas | undefined

  $effect(() => {
    glass = attachGlassCanvas(canvas, () => ({
      width: areaW + MARGIN.x * 2 * unit,
      height: (MARGIN.top + MARGIN.bottom) * unit,
      unit,
      cursorLight: true,
      step(dt, reduced) {
        const s = sim
        const pressTarget = s.pressed ? 1 : 0
        if (reduced) {
          s.value = {x: fraction, v: 0}
          s.press = {x: pressTarget, v: 0}
          s.stretch = 0
          return false
        }
        const moving = stepSpring(s.value, fraction, Math.max(motionSmoothing, 0.01), 1, dt)
        // Velocity-driven squash & stretch
        const speed = s.value.v * length
        const stretch = Math.max(-0.04, Math.min(0.04, speed * 3e-5 * motionStretch))
        s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18)
        const zeta = Math.min(1, Math.max(0.05, 1 - pressBounce))
        const pressing = stepSpring(s.press, pressTarget, Math.max(pressSpeed, 0.01), zeta, dt)
        return moving || pressing || Math.abs(s.stretch) > 1e-4
      },
      draw(bg, _fg, tokens) {
        const s = sim
        drawTrack(bg, {
          x: MARGIN.x * unit,
          y: MARGIN.top * unit,
          length: areaW,
          height: TRACK * unit,
          fillEnd: (MARGIN.x + s.value.x * length) * unit,
          track: tokens.track,
          accent: color ?? tokens.accent
        })
        const {lens, x} = glassCenter()
        return {
          ...lens,
          x: MARGIN.x + x,
          y: MARGIN.top,
          stretchX: 1 + Math.abs(s.stretch),
          stretchY: 1 - Math.abs(s.stretch) * 0.45,
          shiftX: s.stretch * -60,
          // The resting thumb is a white pill in both themes; it turns to glass only while held.
          frostCenter: '#ffffff',
          frostEdge: '#e9ebef'
        }
      }
    }))
    return () => glass?.destroy()
  })

  $effect(() => {
    void [value, areaW, color, size, theme, min, max, restFrost, optics]
    glass?.invalidate()
  })

  function set(next: number) {
    if (next === value) return
    value = next
    onChange?.(next)
  }

  function setFraction(f: number) {
    const raw = min + saturate(f) * (max - min)
    set(Math.min(max, Math.max(min, Math.round(raw / step) * step)))
  }

  /** Keeps the pointer while it drags. A pointer the browser no longer counts as down (a synthetic one) is just not captured. */
  function capture(e: PointerEvent & {currentTarget: HTMLElement}) {
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Nothing to capture: the drag still follows the moves that reach the control.
    }
  }

  const localX = (e: PointerEvent & {currentTarget: HTMLElement}) => e.clientX - e.currentTarget.getBoundingClientRect().left

  function onpointerdown(e: PointerEvent & {currentTarget: HTMLDivElement}) {
    if (e.button !== 0 || drag) return
    capture(e)
    sim.pressed = true
    const x = localX(e)
    const {lens, x: gx} = glassCenter()
    let start = fraction
    // Clicked the track rather than the glass: jump there, then drag relative to it.
    if (Math.abs(x / unit - gx) > lens.hx + 8) {
      start = x / areaW
      setFraction(start)
    }
    drag = {id: e.pointerId, startX: x, startFraction: start, before: value, moved: false}
    e.preventDefault()
    input.focus({preventScroll: true})
    glass?.invalidate()
  }

  function onpointermove(e: PointerEvent & {currentTarget: HTMLDivElement}) {
    const d = drag
    if (!d || e.pointerId !== d.id) return
    const dx = localX(e) - d.startX
    if (Math.abs(dx) > 3) d.moved = true
    setFraction(d.startFraction + dx / areaW)
  }

  function onpointerup(e: PointerEvent & {currentTarget: HTMLDivElement}) {
    const d = drag
    if (d && e.pointerId !== d.id) return
    // A touch the page took for a scroll leaves the value as it found it.
    if (d && e.type === 'pointercancel' && !d.moved) set(d.before)
    drag = null
    sim.pressed = false
    glass?.invalidate()
  }

  let input: HTMLInputElement
</script>

<div data-theme={theme} class="glass-slider">
  {#if label || showValue}
    <div class="head">
      {#if label}<label for={id} class="label">{label}</label>{:else}<span></span>{/if}
      {#if showValue}<span class="value">{Math.round(value)}</span>{/if}
    </div>
  {/if}
  <div class="row">
    {#if startIcon}<span class="icon" style:--icon="{iconSize}px">{@render startIcon()}</span>{/if}
    <div
      class="track"
      style:height="{areaH}px"
      bind:clientWidth={areaW}
      {onpointerdown}
      {onpointermove}
      {onpointerup}
      onpointercancel={onpointerup}
      role="presentation"
    >
      <canvas
        bind:this={canvas}
        aria-hidden="true"
        style:left="{-MARGIN.x * unit}px"
        style:top="{areaH / 2 - MARGIN.top * unit}px"
        style:width="{areaW + MARGIN.x * 2 * unit}px"
        style:height="{(MARGIN.top + MARGIN.bottom) * unit}px"
      ></canvas>
      <!-- The input takes focus, keys and the form; the canvas draws the glass. -->
      <input
        bind:this={input}
        {id}
        type="range"
        {name}
        {min}
        {max}
        {step}
        aria-label={label ? undefined : 'Value'}
        value={value}
        oninput={e => set(Number(e.currentTarget.value))}
      />
    </div>
    {#if endIcon}<span class="icon" style:--icon="{iconSize}px">{@render endIcon()}</span>{/if}
  </div>
</div>

<style>
  .glass-slider {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    max-width: 28rem;
  }

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px;
    font-size: 13px;
    font-weight: 500;
  }

  .label { color: var(--glass-control-text, #171717); }
  :global([data-theme='dark']) .label { color: var(--glass-control-text, #fff); }
  .value { color: #737373; font-variant-numeric: tabular-nums; }

  .row {
    display: flex;
    align-items: center;
    gap: 16px;
    color: #737373;
  }

  .icon {
    position: relative;
    z-index: 10;
    display: inline-flex;
  }

  .icon :global(svg) { width: var(--icon); height: var(--icon); }

  .track {
    position: relative;
    flex: 1;
    border-radius: 999px;
    cursor: grab;
    touch-action: pan-y;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .track:active { cursor: grabbing; }

  .track:has(input:focus-visible) {
    outline: 2px solid #3291ff;
    outline-offset: 4px;
  }

  canvas {
    position: absolute;
    max-width: none;
    pointer-events: none;
  }

  input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    pointer-events: none;
  }
</style>
