<script lang="ts">
  import FormField from 'src/forms/FormField.svelte'
  import {today, yesterday} from '../i18n'

  interface Props {
    from?: string
    until?: string
    class?: string
  }

  let {from = $bindable(yesterday), until = $bindable(today), class: className = ''}: Props = $props()
</script>

<div class={className}>
  <div class="md:flex align-items-center">
    <FormField type="date" bind:value={from}/>
    <span class="mx-1 my-2">-</span>
    <FormField type="date" bind:value={until}/>
  </div>
</div>
