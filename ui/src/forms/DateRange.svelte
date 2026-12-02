<script lang="ts">
  import FormField from 'src/forms/FormField.svelte'
  import {today, yesterday} from '../i18n'

  interface Props {
    from?: string
    until?: string
    class?: string
  }

  // no fallbacks on bindable props: parents may bind to undefined fields
  let {from = $bindable(), until = $bindable(), class: className = ''}: Props = $props()

  if (!until) until = today
  if (!from) from = yesterday
</script>

<div class={className}>
  <div class="md:flex align-items-center">
    <FormField type="date" bind:value={from}/>
    <span class="mx-1 my-2">-</span>
    <FormField type="date" bind:value={until}/>
  </div>
</div>
