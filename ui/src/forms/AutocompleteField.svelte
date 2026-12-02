<script lang="ts">
  import { run } from 'svelte/legacy';

  import FormField from './FormField.svelte'
  import api from 'src/api/api'
  import {debounce} from '../shared/debounce'

  type T = any


  if (rest.autofocus == undefined) rest.autofocus = true
  else if (rest.autofocus == false) rest.autofocus = undefined

  let matches: T[] = []
  let options: string[] = $state([])

  interface Props {
    label?: string|undefined;
    apiPath: string;
    optionMapper: (m: T) => string;
    selected?: T|undefined;
    query?: any;
    selectSingleMatch?: boolean;
    onselected?: ((selected: T) => void) | undefined;
    id?: any;
    [key: string]: any
  }

  let {
    label = undefined,
    apiPath,
    optionMapper,
    selected = $bindable(undefined),
    query = $bindable(selected ? optionMapper(selected) : ''),
    selectSingleMatch = true,
    onselected = undefined,
    id = apiPath.replace('/', '-'),
    ...rest
  }: Props = $props();

  const request = debounce(async (q: string) => {
    const selectedIndex = options.indexOf(q)
    if (selectedIndex >= 0) {
      selected = matches[selectedIndex]
      return onselected?.(selected)
    }
    else selected = undefined

    if (q.length >= 3) matches = await api.get(`${apiPath}?q=${encodeURIComponent(q)}`) as any[]
    else matches = []
    options = matches.map(optionMapper)
    if (selectSingleMatch && options.length == 1) {
      if (!options[0].includes(q)) query = options[0]
      selected = matches[0]
    }
  })

  function onQueryChange(query: string) {
    if (query) request(query)
    else {
      matches = options = []
      selected = undefined
    }
  }

  run(() => {
    onQueryChange(query)
  });
</script>

<FormField {label} type="search" bind:value={query} list="{id}-list" autocomplete="off" {...rest}/>
<datalist id="{id}-list">
  {#each options as o}
    <option>{o}</option>
  {/each}
</datalist>
