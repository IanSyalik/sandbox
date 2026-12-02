<script lang="ts">
  import type {Writable} from 'svelte/store'
  import {getContext} from 'svelte'

  let matrix: Writable<DOMMatrix> = getContext('matrix')
  interface Props {
    data?: DOMPoint[];
    [key: string]: any
  }

  let { data = [], ...rest }: Props = $props();

  function cratePath(data: DOMPoint[], matrix: DOMMatrix) {
    return (data ?? []).map(p => matrix?.transformPoint(p) ?? p).map(p => `${p.x},${p.y}`).join(' ')
  }
  let points = $derived(cratePath(data, $matrix))
</script>

<polyline {points} {...rest} fill="none"></polyline>

