<script lang="ts">
  // What a glass button says or shows, changing as it does in every glass button: when it becomes
  // something else, plain text comes in letter by letter, each letter out of a blur and the dark,
  // and anything else (an icon) rises in as one piece out of a soft blur. Nothing plays for what was
  // there from the start. Svelte version of Liquid Glass UI's GlassSwap (MIT): React compared what it
  // was handed; here the rendered content is watched, so `{done ? 'Saved' : 'Save'}` just works.
  // The animations are GLASS_CSS's ([data-glass-letter], [data-glass-in]; reduced motion only fades).
  import type {Snippet} from 'svelte'

  let {children}: {children?: Snippet} = $props()

  let source: HTMLSpanElement
  /** How many times it has changed; 0 = as it was rendered first. */
  let turn = $state(0)
  /** The text spelt out letter by letter, or null when what it shows is not plain text. */
  let text = $state<string | null>(null)

  $effect(() => {
    let last = source.innerHTML
    const watch = new MutationObserver(() => {
      const now = source.innerHTML
      if (now === last) return
      last = now
      const plain = [...source.childNodes].every(node => node.nodeType === Node.TEXT_NODE || node.nodeType === Node.COMMENT_NODE)
      text = plain ? (source.textContent ?? '').trim() : null
      turn++
      if (!plain) {
        // The same element plays its rise again.
        source.removeAttribute('data-glass-in')
        void source.offsetWidth
        source.setAttribute('data-glass-in', '')
      }
    })
    watch.observe(source, {subtree: true, childList: true, characterData: true})
    return () => watch.disconnect()
  })

  const spelt = $derived(turn > 0 && text !== null)
</script>

{#if spelt}
  {#key turn}
    <span class="letters" aria-hidden="true">
      {#each Array.from(text ?? '') as char, i (i)}<span data-glass-letter="" style:--glass-c={i}>{char}</span>{/each}
    </span>
  {/key}
{/if}
<!-- What the button really says: still read by screen readers while its letters play. -->
<span bind:this={source} class="source" class:spelt>{@render children?.()}</span>

<style>
  .letters { white-space: pre; }

  .source {
    display: inline-flex;
    align-items: center;
  }

  .source.spelt {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
