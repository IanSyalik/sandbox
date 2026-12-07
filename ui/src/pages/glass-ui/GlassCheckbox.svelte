<script lang="ts">
  // A checkbox under a cap of glass: the box is recessed beneath it, the check draws itself in as
  // the colour arrives, and the cap swells while pressed. Svelte version of Liquid Glass UI's
  // Checkbox (MIT): the drawing is upstream's (lib/controls/glass); role="checkbox", Space, the label
  // and a hidden input for forms are written here.
  import {untrack} from 'svelte'
  import {attachGlassCanvas, type GlassCanvas} from './glass-canvas'
  import {roundRect, scaleOptics} from './lib/controls/glass/draw'
  import {PRESS, pressedLens, saturate, sliderOptics, stepSpring, type Spring} from './lib/controls/glass/physics'

  interface Props {
    checked?: boolean
    onChange?: (checked: boolean) => void
    label?: string
    description?: string
    /** Follow the page (default) or force a look: the nearest data-theme decides. */
    theme?: 'light' | 'dark'
    /** Colour of the box while checked: a hex, rgb() or named colour, not a CSS variable. Default: the kit's blue. */
    color?: string
    shape?: 'rounded' | 'circle'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    /** Its name for screen readers when it has no `label`. */
    'aria-label'?: string
    /** Submits with the form around it under this name while checked. */
    name?: string
    /** Lens swell while pressed. */
    swell?: number
  }

  let {
    checked = $bindable(false),
    onChange,
    label,
    description,
    theme,
    color,
    shape = 'rounded',
    size = 'md',
    disabled = false,
    'aria-label': ariaLabel,
    name,
    swell = 1.18
  }: Props = $props()

  const boxSizes = {sm: 18, md: 22, lg: 28}
  // A 100-unit glass cap over a recessed box.
  const BOX = 100
  const MARGIN = {x: 40, top: 40, bottom: 120}
  // The cap overhangs the box and bends it at rest too, so the glass always reads as glass.
  const CAP = 1.2
  const REST_BEND = 0.55

  const id = $props.id()
  const box = $derived(boxSizes[size])
  const unit = $derived(box / BOX)
  const radius = $derived(shape === 'circle' ? BOX / 2 : 30)
  const width = $derived((BOX + MARGIN.x * 2) * unit)
  const height = $derived((BOX + MARGIN.top + MARGIN.bottom) * unit)

  const sim = {fill: {x: untrack(() => checked) ? 1 : 0, v: 0} as Spring, press: {x: 0, v: 0} as Spring}
  let pressed = false

  /** The check stroke draws itself in as the fill arrives. */
  function drawMark(ctx: CanvasRenderingContext2D, progress: number, cx: number, cy: number, b: number) {
    if (progress <= 0.02) return
    const pts = [
      [-0.27, 0.02],
      [-0.08, 0.2],
      [0.29, -0.2]
    ].map(([px, py]) => [cx + px * b, cy + py * b])
    const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1])
    const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1])
    ctx.save()
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = b * 0.13
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.setLineDash([l1 + l2, l1 + l2])
    ctx.lineDashOffset = (l1 + l2) * (1 - progress)
    ctx.beginPath()
    ctx.moveTo(pts[0][0], pts[0][1])
    ctx.lineTo(pts[1][0], pts[1][1])
    ctx.lineTo(pts[2][0], pts[2][1])
    ctx.stroke()
    ctx.restore()
  }

  let canvas: HTMLCanvasElement
  let glass: GlassCanvas | undefined

  // Upstream's useGlassCap: a glass cap over a recessed box whose mark draws beneath it.
  $effect(() => {
    glass = attachGlassCanvas(canvas, () => ({
      width,
      height,
      unit,
      cursorLight: true,
      step(dt, reduced) {
        const s = sim
        if (reduced) {
          s.fill = {x: checked ? 1 : 0, v: 0}
          s.press = {x: pressed ? 1 : 0, v: 0}
          return false
        }
        const a = stepSpring(s.fill, checked ? 1 : 0, 18, 1, dt)
        const b = stepSpring(s.press, pressed ? 1 : 0, PRESS.omega, PRESS.zeta, dt)
        return a || b
      },
      draw(bg, _fg, tokens) {
        const s = sim
        const x = MARGIN.x * unit
        const y = MARGIN.top * unit
        const r = (radius / BOX) * box
        // Recessed box, accent fill, then the mark — all beneath the glass.
        roundRect(bg, x, y, box, box, r)
        bg.fillStyle = tokens.well
        bg.fill()
        const p = saturate(s.fill.x)
        if (p > 0) {
          bg.save()
          bg.globalAlpha = p
          roundRect(bg, x, y, box, box, r)
          bg.fillStyle = color ?? tokens.accent
          bg.fill()
          drawMark(bg, p, x + box / 2, y + box / 2, box)
          bg.restore()
        }
        const scaled = scaleOptics(sliderOptics, (BOX * CAP * swell) / 120)
        const o = {...scaled, restRefraction: scaled.refraction * REST_BEND, cornerRadius: radius * CAP * swell}
        const lens = pressedLens(s.press.x, {w: BOX * CAP, h: BOX * CAP}, {w: BOX * CAP * swell, h: BOX * CAP * swell}, 0, o)
        lens.radius = radius * (lens.hy / (BOX / 2))
        return {...lens, x: MARGIN.x + BOX / 2, y: MARGIN.top + BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0}
      }
    }))
    return () => glass?.destroy()
  })

  $effect(() => {
    void [checked, color, shape, size, theme, disabled, swell]
    glass?.invalidate()
  })

  function press(down: boolean) {
    pressed = down
    glass?.invalidate()
  }

  function onclick() {
    if (disabled) return
    checked = !checked
    onChange?.(checked)
  }
</script>

<span data-theme={theme} class="glass-checkbox">
  <button
    {id}
    type="button"
    role="checkbox"
    aria-checked={checked}
    aria-labelledby={label ? `${id}-label` : undefined}
    aria-label={label ? undefined : ariaLabel}
    {disabled}
    class="control"
    style:width="{box}px"
    style:height="{box}px"
    style:border-radius="{shape === 'circle' ? box / 2 : box * 0.3}px"
    onpointerdown={() => press(true)}
    onpointerup={() => press(false)}
    onpointerleave={() => press(false)}
    onpointercancel={() => press(false)}
    {onclick}
  >
    <canvas
      bind:this={canvas}
      aria-hidden="true"
      style:left="{-MARGIN.x * unit}px"
      style:top="{-MARGIN.top * unit}px"
      style:width="{width}px"
      style:height="{height}px"
    ></canvas>
  </button>
  {#if label}
    <label for={id} class="text" style:min-height="{box}px">
      <span id="{id}-label" class="label">{label}</span>
      {#if description}<span class="description">{description}</span>{/if}
    </label>
  {/if}
  {#if name && checked}<input type="hidden" {name} value="on"/>{/if}
</span>

<style>
  .glass-checkbox {
    display: inline-flex;
    align-items: flex-start;
    gap: 12px;
  }

  .control {
    position: relative;
    flex-shrink: 0;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .control:focus-visible {
    outline: 2px solid #3291ff;
    outline-offset: 2px;
  }

  .control:disabled { cursor: not-allowed; opacity: 0.4; }

  canvas {
    position: absolute;
    max-width: none;
    pointer-events: none;
  }

  .text {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    cursor: pointer;
    user-select: none;
  }

  .label { font-size: 13px; line-height: 20px; font-weight: 500; color: var(--glass-control-text, #171717); }
  .description { font-size: 12px; color: #737373; }
  :global([data-theme='dark']) .label { color: var(--glass-control-text, #fff); }
</style>
