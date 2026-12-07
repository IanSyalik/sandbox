<script lang="ts" generics="T extends string">
  // A segmented control whose selection slides as a liquid glass lens: it leaves the old option,
  // swells into clear glass that bends and magnifies the options it passes, and settles on the new
  // one. Press and hold opens the glass where the press lands; drag it and let go to choose.
  //
  //   <GlassTabs aria-label="Range" bind:value={range}
  //              options={[{value: 'day', label: 'Day'}, {value: 'week', label: 'Week'}]}/>
  //
  // Svelte version of Liquid Glass UI's GlassTabs (MIT). The behaviour upstream takes from UI SDK's
  // segmented control is written here: a radiogroup with one tab stop, arrow keys, Home and End
  // that move the selection, and a hidden input so `name` submits with a form.
  // Colours are CSS variables: --glass-tabs-track, --glass-tabs-text, --glass-tabs-selected-text,
  // and `highlight`, the colour of the resting pill and of the lens.
  import type {Snippet} from 'svelte'
  import GlassLens from './GlassLens.svelte'

  type Option = {value: T, label?: string, icon?: Snippet, 'aria-label'?: string}

  interface Props {
    options: readonly Option[]
    value?: T | null
    onValueChange?: (value: T) => void
    'aria-label': string
    /** Submits the selected value under this name with the form around it. */
    name?: string
    size?: 'sm' | 'md' | 'lg'
    /** The resting pill's colour, which is also the lens's. Default white. */
    highlight?: string
    disabled?: boolean
    class?: string
  }

  let {
    options,
    value = $bindable(null),
    onValueChange,
    'aria-label': ariaLabel,
    name,
    size = 'md',
    highlight = '#fff',
    disabled = false,
    class: className = ''
  }: Props = $props()

  const buttons: HTMLButtonElement[] = $state([])

  function choose(next: T) {
    if (disabled || next === value) return
    value = next
    onValueChange?.(next)
  }

  function onkeydown(e: KeyboardEvent) {
    const at = options.findIndex(o => o.value === value)
    const last = options.length - 1
    const to = {
      ArrowRight: at < last ? at + 1 : 0,
      ArrowDown: at < last ? at + 1 : 0,
      ArrowLeft: at > 0 ? at - 1 : last,
      ArrowUp: at > 0 ? at - 1 : last,
      Home: 0,
      End: last
    }[e.key]
    if (to === undefined || disabled) return
    e.preventDefault()
    choose(options[to].value)
    buttons[to]?.focus()
  }
</script>

<!-- The lens must be the container's first child. The group itself takes no focus: its selected radio does. -->
<!-- svelte-ignore a11y_interactive_supports_focus -->
<div
  role="radiogroup"
  aria-label={ariaLabel}
  aria-disabled={disabled || undefined}
  data-glass-host=""
  class="glass-tabs {className}"
  {onkeydown}
>
  <GlassLens {value} {disabled}/>
  {#each options as option, i (option.value)}
    {@const selected = option.value === value}
    <button
      bind:this={buttons[i]}
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={option['aria-label']}
      tabindex={selected || (value === null && i === 0) ? 0 : -1}
      {disabled}
      class="option {size}"
      class:selected
      onclick={() => choose(option.value)}
    >
      {#if selected}
        <span aria-hidden="true" data-glass-highlight="" class="highlight" style:background-color={highlight}></span>
      {/if}
      {#if option.icon}<span class="icon">{@render option.icon()}</span>{/if}
      {#if option.label}<span class="label">{option.label}</span>{/if}
    </button>
  {/each}
  {#if name}<input type="hidden" {name} value={value ?? ''}/>{/if}
</div>

<style>
  .glass-tabs {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    background: var(--glass-tabs-track, rgb(0 0 0 / 0.05));
  }

  .option {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 999px;
    background: none;
    font: inherit;
    font-weight: 600;
    white-space: nowrap;
    color: var(--glass-tabs-text, #737373);
    cursor: pointer;
    user-select: none;
    outline: none;
    transition: color 0.2s;
  }

  .option:hover, .option.selected { color: var(--glass-tabs-selected-text, #171717); }
  .option:focus-visible { box-shadow: 0 0 0 2px #3291ff; }
  .option:disabled { cursor: not-allowed; opacity: 0.5; }

  /* While the lens shows: the flat pill hides, and the selected label reads as the others do. */
  .glass-tabs:global([data-glass-moving]) .option { transition: none; }
  .glass-tabs:global([data-glass-moving]) .highlight { opacity: 0; }
  .glass-tabs:global([data-glass-traveling]) .option.selected { color: var(--glass-tabs-text, #737373); }

  .highlight {
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  .icon, .label {
    position: relative;
    z-index: 20;
    display: flex;
  }

  .sm { height: 28px; padding: 0 12px; font-size: 12px; gap: 6px; --icon: 14px; }
  .md { height: 32px; padding: 0 14px; font-size: 13px; gap: 6px; --icon: 16px; }
  .lg { height: 40px; padding: 0 16px; font-size: 14px; gap: 8px; --icon: 16px; }

  .icon :global(svg) { width: var(--icon); height: var(--icon); flex-shrink: 0; }
</style>
