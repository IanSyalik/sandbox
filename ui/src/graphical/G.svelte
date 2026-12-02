<script lang="ts">
  import type {Snippet} from 'svelte'
  import type {SVGAttributes} from 'svelte/elements'

  interface Props extends SVGAttributes<SVGGElement> {
    /** bounding box of the rendered content, for the parent to bind to */
    width?: number
    height?: number
    children?: Snippet
  }

  let {width = $bindable(0), height = $bindable(0), children, ...rest}: Props = $props()

  let g: SVGGElement | undefined = $state()

  // re-measure whenever the content changes (replaces Svelte 4 afterUpdate)
  $effect(() => {
    if (!g) return
    const el = g
    const measure = () => ({width, height} = el.getBBox())
    measure()
    const observer = new MutationObserver(measure)
    observer.observe(el, {subtree: true, childList: true, characterData: true, attributes: true})
    return () => observer.disconnect()
  })
</script>

<g {...rest} bind:this={g}>{@render children?.()}</g>
