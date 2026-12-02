<script lang="ts">
  import { run } from 'svelte/legacy';

  import G from 'src/graphical/G.svelte'
  import {getContext} from 'svelte'
  import type {Writable} from 'svelte/store'

  let matrix: Writable<DOMMatrix> = getContext('matrix')
  interface Props {
    data?: DOMPoint[];
  }

  let { data = [] }: Props = $props();

  let points: DOMPoint[] = $state([])

  function cratePath(data: DOMPoint[], matrix: DOMMatrix) {
    return (data ?? []).map(p => matrix?.transformPoint(p) ?? p)
  }

  let height = $state(0)
  run(() => {
    points = cratePath(data, $matrix)
  });
</script>
<G bind:height transform="translate(0,{height/2})">
  {#each points as {x, y}, i }
    <text alignment-baseline="middle" {x} y="0" text-anchor="middle">{data[i].x}</text>
  {/each}
</G>
