<script lang="ts">
  import { run } from 'svelte/legacy';

  import type {Writable} from 'svelte/store'
  import {getContext} from 'svelte'

  let matrix: Writable<DOMMatrix> = getContext('matrix')
  interface Props {
    dataX?: DOMPoint[];
    dataY?: DOMPoint[];
    chartWidth?: number;
    chartHeight?: number;
  }

  let {
    dataX = [],
    dataY = [],
    chartWidth = 0,
    chartHeight = 0
  }: Props = $props();

  let pointsX: DOMPoint[] = $state([])
  let pointsY: DOMPoint[] = $state([])

  function transform(data: DOMPoint[], matrix: DOMMatrix) {
    return (data ?? []).map(p => matrix?.transformPoint(p) ?? p)
  }
  run(() => {
    pointsX = transform(dataX, $matrix)
  });
  run(() => {
    pointsY = transform(dataY, $matrix)
  });
</script>
{#each pointsX as {x, w}, i }
  <line x1={x} y1="0" x2={x} y2={chartHeight} stroke="gray" stroke-width={dataX[i].x%10===0?2:1}></line>
{/each}

{#each pointsY as {y, w}, i }
  <line x1=0 y1={y} x2={chartWidth} y2={y} stroke="gray" stroke-width={dataY[i].y===0?3:1}></line>
{/each}
