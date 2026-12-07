<script lang="ts">
  // A button made of liquid glass: it swells under the pointer, grows when pressed, and a pointer
  // that holds it and drags away pulls it after itself (`pull={false}` keeps it in place).
  // Clear glass bends the page behind it; tinted glass takes its colour from `color`.
  // Svelte version of Liquid Glass UI's GlassButton (MIT), with plain CSS instead of Tailwind.
  // Return a Promise from `onclick` and the button stays busy until it settles.
  import type {Snippet} from 'svelte'
  import type {HTMLButtonAttributes} from 'svelte/elements'
  import GlassLayer from './GlassLayer.svelte'
  import type {GlassMaterial} from './lib/glass-layer'

  interface Props extends Omit<HTMLButtonAttributes, 'color'> {
    /** `clear` bends the page behind it (default); `tinted` is painted in `color`. */
    material?: GlassMaterial
    size?: 'sm' | 'md' | 'lg' | 'xl'
    /** Tinted glass: its colour, any CSS colour. */
    color?: string
    /** Clear glass: how much tint covers the backdrop (0–1, default 0.6). */
    tint?: number
    /** Hold and drag: the button follows the pointer a little and swings back. Default true. */
    pull?: boolean
    icon?: Snippet
    iconPosition?: 'start' | 'end'
    children?: Snippet
  }

  let {
    material = 'clear',
    size = 'md',
    color,
    tint,
    pull = true,
    icon,
    iconPosition = 'end',
    children,
    class: className = '',
    type = 'button',
    disabled,
    onclick,
    ...rest
  }: Props = $props()

  let busy = $state(false)

  async function click(e: MouseEvent & {currentTarget: EventTarget & HTMLButtonElement}) {
    if (busy) return
    const result = onclick?.(e) as unknown
    if (!(result instanceof Promise)) return
    busy = true
    try {
      await result
    } finally {
      busy = false
    }
  }
</script>

<button
  data-glass-host=""
  {type}
  class="glass-button {size} {material} {className}"
  style:background-color={material === 'tinted' ? color : undefined}
  disabled={disabled || undefined}
  aria-busy={busy || undefined}
  onclick={click}
  {...rest}
>
  <GlassLayer {material} {tint} {pull}/>
  {#if icon && iconPosition === 'start'}<span class="icon">{@render icon()}</span>{/if}
  {@render children?.()}
  {#if icon && iconPosition === 'end'}<span class="icon">{@render icon()}</span>{/if}
</button>

<style>
  .glass-button {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    font: inherit;
    font-weight: 600;
    white-space: nowrap;
    user-select: none;
    cursor: pointer;
    outline: none;
  }

  .glass-button:focus-visible {
    outline: 2px solid #3291ff;
    outline-offset: 2px;
  }

  .glass-button:disabled, .glass-button[aria-busy='true'] {
    cursor: not-allowed;
    opacity: 0.4;
  }

  .sm { height: 32px; gap: 6px; padding: 0 16px; font-size: 13px; }
  .md { height: 40px; gap: 8px; padding: 0 20px; font-size: 14px; }
  .lg { height: 48px; gap: 8px; padding: 0 24px; font-size: 15px; }
  .xl { height: 64px; gap: 10px; padding: 0 32px; font-size: 18px; }

  .icon {
    display: inline-flex;
    flex-shrink: 0;
  }

  .icon :global(svg) { width: 1.1em; height: 1.1em; }

  /* The look before the glass draws, and for good without WebGL2. */
  .clear {
    border: 1px solid rgb(0 0 0 / 0.1);
    background: rgb(255 255 255 / 0.6);
    color: #171717;
    box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
    backdrop-filter: blur(12px);
  }

  /* Clear glass picks its text colour from the tone it ends up. */
  .clear[data-glass-tone='dark'] { color: #fff; }
  .clear[data-glass-tone='light'] { color: #171717; }

  .tinted {
    border: 0;
    color: #fff;
  }
</style>
