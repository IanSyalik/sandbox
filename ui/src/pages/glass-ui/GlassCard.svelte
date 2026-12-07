<script lang="ts">
  // A card made of liquid glass. Your content sits on it; its face frosts and tints whatever lies
  // behind the card, so the text stays readable, and its rim pulls it towards the centre. It stays
  // still under the pointer: a card holds content, it is not a button. Size and padding are yours.
  //
  //   <GlassCard style="width: 16rem; padding: 1.25rem">…</GlassCard>          frosted glass
  //   <GlassCard blur={0} tint={0.3}>…</GlassCard>                            clearer glass
  //   <GlassCard material="tinted" color="#0a84ff">…</GlassCard>
  //
  // On a light page it is white glass, on a dark one dark glass with a fine white line inside its
  // rim. Svelte version of Liquid Glass UI's GlassCard (MIT): the optics below are upstream's.
  import type {Snippet} from 'svelte'
  import type {HTMLAttributes} from 'svelte/elements'
  import GlassLayer from './GlassLayer.svelte'
  import type {GlassMaterial, GlassOptics} from './lib/glass-layer'

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
    /** `clear` (default) frosts and bends what is behind; `tinted` is painted in `color`. */
    material?: GlassMaterial
    /** Tinted glass: its colour, any CSS colour. */
    color?: string
    /** Clear glass: how much tint covers the backdrop (0–1). Default 0.85 of white on a light page, 0.62 of dark grey on a dark one. */
    tint?: number
    /** Clear glass: how much the backdrop is frosted, in px like CSS `blur()` (default 3). `0` shows it sharp. */
    blur?: number
    /** Repaint the backdrop every frame, for content that moves behind the card. */
    live?: boolean
    /** Fine-tuning of the glass, merged over the card's own. */
    optics?: GlassOptics
    /** Its corners, a CSS length. Default 28px; the glass takes the same shape. */
    radius?: string
    children?: Snippet
  }

  // Upstream's card glass: the rim pulls the backdrop towards the centre, fading as
  // (1 − d / (0.7 × half))^12 so the bend stays near the edge; a 3 px frost, 1.5 times as saturated,
  // under an 85% white tint (62% of #282828 on a dark page). Dark glass has a white line at 45% just
  // inside its rim and a faint black outline on its very edge. The drop shadow is CSS.
  const CARD_OPTICS: GlassOptics = {
    bendMode: 'radial',
    borderColor: '#000000',
    borderAlpha: 0,
    borderWidth: 0.95,
    outlineColor: '#000000',
    outlineAlpha: 0,
    outlineWidth: 0.1,
    frostMix: 1,
    frostEdge: 1,
    saturation: 1.5,
    refraction: 1,
    bendDepth: 0.7,
    bendCurve: 12,
    dispersion: 0,
    magnify: 0,
    light: 0,
    cursorLight: false,
    shadow: 0
  }
  const TINT = 0.85
  const DARK = {tintColor: '#282828', tint: 0.62, borderColor: '#ffffff', borderAlpha: 0.45, outlineColor: '#000000', outlineAlpha: 0.17}

  let {
    material = 'clear',
    color,
    tint,
    blur = 3,
    live = false,
    optics,
    radius = '28px',
    children,
    class: className = '',
    ...rest
  }: Props = $props()

  const percent = (v: number) => `${Math.min(1, Math.max(0, v)) * 100}%`

  // Yours over the card's own; a `tint`, line or outline of yours applies to dark glass too.
  const glass: GlassOptics = $derived({
    ...CARD_OPTICS,
    ...optics,
    dark: {
      tintColor: DARK.tintColor,
      tint: tint ?? DARK.tint,
      borderColor: optics?.borderColor ?? DARK.borderColor,
      borderAlpha: optics?.borderAlpha ?? DARK.borderAlpha,
      outlineColor: optics?.outlineColor ?? DARK.outlineColor,
      outlineAlpha: optics?.outlineAlpha ?? DARK.outlineAlpha,
      ...optics?.dark
    }
  })
</script>

<div
  data-glass-host=""
  class="glass-card {material} {className}"
  style:--glass-card-tint={percent(tint ?? TINT)}
  style:--glass-card-tint-dark={percent(tint ?? DARK.tint)}
  style:--glass-card-blur="{Math.max(0, blur)}px"
  style:border-radius={radius}
  style:background-color={material === 'tinted' ? color : undefined}
  {...rest}
>
  <!-- The glass layer must be the host's first child. -->
  <GlassLayer {material} tint={tint ?? TINT} {blur} {live} swell={false} optics={glass}/>
  <!-- The drop shadow, under the glass: an outer box-shadow never paints inside its own box. -->
  <span aria-hidden="true" class="shadow"></span>
  {@render children?.()}
</div>

<style>
  .shadow {
    position: absolute;
    inset: 0;
    z-index: -2;
    border-radius: inherit;
    pointer-events: none;
    box-shadow: 0 16.5px 36px rgb(0 0 0 / 0.08), 0 26.4px 55.9px rgb(0 0 0 / 0.08);
  }

  /* The look before the glass draws, and for good without WebGL2: the same tint and frost in CSS. */
  .clear {
    border: 1px solid transparent;
    background: rgb(255 255 255 / var(--glass-card-tint));
    color: #171717;
    backdrop-filter: blur(var(--glass-card-blur)) saturate(1.5);
  }

  .clear[data-glass-tone='dark'] { color: #fff; }
  .clear[data-glass-tone='light'] { color: #171717; }

  .tinted { color: #fff; }
</style>
