<script lang="ts">
  import { run } from 'svelte/legacy';

  import G from 'src/graphical/G.svelte'
  import {getContext} from 'svelte'
  import type {Writable} from 'svelte/store'


  let matrix: Writable<DOMMatrix> = getContext('matrix')
  let points: DOMPoint[] = $state([])

  function cratePath(data: DOMPoint[], matrix: DOMMatrix) {
    return (data ?? []).map(p => matrix?.transformPoint(p) ?? p)
  }

  let width = $state(0)
  interface Props {
    data?: DOMPoint[];
    textAnchor?: 'start' | 'end' | 'middle' | 'inherit';
  }

  let { data = [], textAnchor = 'start' }: Props = $props();

  run(() => {
    points = cratePath(data, $matrix)
  });
</script>
<G bind:width>
  {#each points as {x, y}, i }
    <g transform="translate({textAnchor==='end'? width : 0} {y})">
      <text alignment-baseline="middle" y="0" text-anchor={textAnchor} transform="scale(1,-1)" class="p-4">{data[i].y}</text>
    </g>
  {/each}
</G>
