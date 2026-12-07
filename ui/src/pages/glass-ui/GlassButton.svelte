<script lang="ts">
  // A button made of liquid glass: it swells under the pointer, grows when pressed, and a pointer
  // that holds it and drags away pulls it after itself (`pull={false}` keeps it in place).
  // Clear glass bends the page behind it; tinted glass takes its colour from `color`.
  // Svelte version of Liquid Glass UI's GlassButton (MIT), with plain CSS instead of Tailwind.
  //
  //   <GlassButton icon={arrow}>Get started</GlassButton>                   clear glass
  //   <GlassButton material="tinted" color="#0a84ff">Save</GlassButton>
  //   <GlassButton href="/docs">Read the docs</GlassButton>                 a link, not a button
  //
  // Return a Promise from `onclick` and the button stays busy until it settles: no second press,
  // announced to screen readers, still focusable. A label or an icon that changes (Save → Saved)
  // comes in out of a blur, letter by letter for plain text (GlassSwap).
  import type {Snippet} from 'svelte'
  import type {HTMLAnchorAttributes, HTMLButtonAttributes} from 'svelte/elements'
  import GlassLayer from './GlassLayer.svelte'
  import GlassSwap from './GlassSwap.svelte'
  import type {GlassTempo} from './lib/engine'
  import type {GlassMaterial} from './lib/glass-layer'

  type Shared = Omit<HTMLButtonAttributes & HTMLAnchorAttributes, 'color' | 'type' | 'onclick'>

  interface Props extends Shared {
    /** `clear` bends the page behind it (default); `tinted` is painted in `color`. */
    material?: GlassMaterial
    size?: 'sm' | 'md' | 'lg' | 'xl'
    /** Tinted glass: its colour, any CSS colour. */
    color?: string
    /** Clear glass: how much tint covers the backdrop (0–1, default 0.6). */
    tint?: number
    /** Hold and drag: the button follows the pointer a little and swings back. Default true. */
    pull?: boolean
    /** Its corners, a CSS length (`12px`, `0.75rem`). Default: a pill. The glass takes the same shape. */
    radius?: string
    /** Render a link (`<a href>`) instead of a `<button>`: the glass is the same. */
    href?: string
    /** `quick`: a label that changes comes in over 250 ms instead of about 400. Default: the page's (setGlassTempo). */
    tempo?: GlassTempo
    type?: 'button' | 'submit' | 'reset'
    /** Return a Promise to keep the button busy until it settles. */
    onclick?: (e: MouseEvent) => unknown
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
    radius,
    href,
    tempo,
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
  const inert = $derived(!!disabled || busy)

  async function click(e: MouseEvent) {
    // A busy button, or a disabled link, takes no press (a disabled <button> gets no click at all).
    if (inert) {
      e.preventDefault()
      return
    }
    const result = onclick?.(e)
    if (!(result instanceof Promise)) return
    busy = true
    try {
      await result
    } finally {
      busy = false
    }
  }
</script>

{#snippet content()}
  <GlassLayer {material} {tint} {pull}/>
  {#if icon && iconPosition === 'start'}<span class="icon"><GlassSwap>{@render icon()}</GlassSwap></span>{/if}
  <GlassSwap>{@render children?.()}</GlassSwap>
  {#if icon && iconPosition === 'end'}<span class="icon"><GlassSwap>{@render icon()}</GlassSwap></span>{/if}
{/snippet}

{#if href !== undefined}
  <a
    data-glass-host=""
    data-glass-tempo={tempo}
    class="glass-button {size} {material} {className}"
    style:background-color={material === 'tinted' ? color : undefined}
    style:border-radius={radius}
    href={disabled ? undefined : href}
    role={disabled ? 'link' : undefined}
    aria-disabled={inert || undefined}
    aria-busy={busy || undefined}
    onclick={click}
    {...rest}
  >{@render content()}</a>
{:else}
  <!-- Busy, it stays focusable (aria-disabled, not disabled): focus is not thrown out of it mid-press. -->
  <button
    data-glass-host=""
    data-glass-tempo={tempo}
    {type}
    class="glass-button {size} {material} {className}"
    style:background-color={material === 'tinted' ? color : undefined}
    style:border-radius={radius}
    disabled={disabled || undefined}
    aria-disabled={busy || undefined}
    aria-busy={busy || undefined}
    onclick={click}
    {...rest}
  >{@render content()}</button>
{/if}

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
    text-decoration: none;
    user-select: none;
    cursor: pointer;
    outline: none;
  }

  .glass-button:focus-visible {
    outline: 2px solid #3291ff;
    outline-offset: 2px;
  }

  .glass-button:disabled, .glass-button[aria-disabled='true'] {
    cursor: not-allowed;
    opacity: 0.4;
  }

  .sm { height: 32px; gap: 6px; padding: 0 16px; font-size: 13px; --icon: 14px; }
  .md { height: 40px; gap: 8px; padding: 0 20px; font-size: 14px; --icon: 16px; }
  .lg { height: 48px; gap: 8px; padding: 0 24px; font-size: 15px; --icon: 18px; }
  .xl { height: 64px; gap: 10px; padding: 0 32px; font-size: 18px; --icon: 20px; }

  .icon {
    display: inline-flex;
    flex-shrink: 0;
  }

  .icon :global(svg) { width: var(--icon); height: var(--icon); }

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
