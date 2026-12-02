<script lang="ts">
  import SelectField from 'src/forms/SelectField.svelte'

  interface Props {
    values: string[]
    options: {[value: string|number]: string|number} | string[] | string | undefined
    select?: HTMLSelectElement
    class?: string
    [key: string]: any
  }

  let {values, options, select = $bindable(), class: className = '', ...rest}: Props = $props()
  const selectId = Math.random().toString()

  let filteredOptions = $derived(Object.entries(options ?? {}).filter(o => !values?.includes(o[0])))
</script>

{#if filteredOptions.length}
  <SelectField id={selectId} bind:select options={filteredOptions.toObject()} value="" emptyOption="+" required={false} class={className} selectClass="plus" {...rest}/>
{/if}

<style lang="postcss" global>
  @reference "./../global.css";

  select.plus {
    background-image: none !important;
    @apply !py-1 !pl-2.5 !pr-0 w-8;
  }
</style>
