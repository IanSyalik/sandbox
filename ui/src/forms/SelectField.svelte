<script lang="ts">
  import FormField from './FormField.svelte'
  import {onMount} from 'svelte'
  import type {HTMLSelectAttributes} from 'svelte/elements'

  interface Props extends Omit<HTMLSelectAttributes, 'value'> {
    label?: string
    id?: string
    emptyOption?: string | false
    options: {[value: string|number]: string|number} | string[] | string
    value?: string | number
    required?: boolean
    disabled?: boolean
    select?: HTMLSelectElement
    selectClass?: string
    class?: string
  }

  let {
    label,
    id,
    emptyOption = false,
    options,
    value = $bindable(),
    required = true,
    disabled = false,
    select = $bindable(),
    selectClass = '',
    class: className = '',
    ...rest
  }: Props = $props()

  let fieldId = $derived(id ?? label?.replace(/\./g, '-'))

  $effect.pre(() => {
    if (typeof value == 'number') value = value.toString()
  })

  onMount(() => {
    if (emptyOption === false && !value) value = Object.keys(options)[0]
  })

  $effect.pre(() => {
    if (emptyOption && !(options as any)[value ?? '']) value = ''
  })
</script>

<FormField id={fieldId} {label} {required} class={className}>
  <select id={fieldId} bind:this={select} class={selectClass}
          bind:value {required} {disabled} {...rest}>
    {#if emptyOption !== false}<option value="">{emptyOption}</option>{/if}
    {#each Object.entries(options) as [v, l] (v)}
      {#if l}<option value={v} disabled={!v?.trim()}>{l}</option>{/if}
    {/each}
  </select>
</FormField>

<style lang="postcss">
  select {
    padding-right: 2em !important;
  }
</style>
