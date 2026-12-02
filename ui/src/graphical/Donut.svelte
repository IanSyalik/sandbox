<script lang="ts">
  import DonutArc from 'src/graphical/DonutArc.svelte'
  import type {Graphics} from 'src/graphical/graphics'

  interface Props {
    radius?: number;
    width?: number;
    items?: Graphics[];
    children?: import('svelte').Snippet<[any]>;
  }

  let {
    radius = 50,
    width = 15.0,
    items = [],
    children
  }: Props = $props();


</script>
<svg viewBox="0 0 {radius*2} {radius*2}">
  <g transform="translate({radius},{radius}) scale(1.0,-1.0)">
    {#each items as item}
      <DonutArc angle={item.angle} color={item.color} offset={item.offset} {radius} {width}/>
    {/each}
    {@render children?.({ radius, width, })}
  </g>
</svg>
