<script lang="ts">
  import type {Snippet} from 'svelte'
  import type {HTMLFieldsetAttributes} from 'svelte/elements'

  interface Props extends Omit<HTMLFieldsetAttributes, 'children'> {
    label: string
    value?: string
    required?: boolean
    options: Record<string, string>
    id?: string
    class?: string
    /** custom label for each option */
    children?: Snippet<[{option: string}]>
  }

  let {
    label,
    value = $bindable(),
    required = true,
    options,
    id = Math.floor(Math.random() * 100).toString(),
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  $effect.pre(() => {
    if (value && options[value] == undefined) value = undefined
  })

  function deselect(option?: string) {
    if (value === option) value = undefined
  }

  const slugify = (str = '') => str.toLowerCase().replace(/ /g, '-').replace(/\./g, '')
</script>

<fieldset {...rest} class={className} id={`group-${id}`} role="radiogroup">
  <legend id={`label-${id}`} class="w-full">{label}</legend>
  {#each Object.entries(options) as [option, optionLabel]}
    {@const oid = id + slugify(option)}
    <div class="flex items-center">
      <input id={oid} type="radio" {required} bind:group={value}
             onclick={() => deselect(option)}
             name={id} value={option}>
      <label for={oid}>
        {#if children}{@render children({option})}{:else}{optionLabel}{/if}
      </label>
    </div>
  {/each}
</fieldset>

<style lang="postcss">
  @reference "./../global.css";

  fieldset {
    @apply pt-1 text-sm font-medium text-gray-700;
  }

  fieldset.classic {
    @apply flex gap-x-3;
  }

  fieldset.classic input {
    @apply w-4 h-4 mr-2 disabled:bg-gray-100;
  }

  fieldset.classic input:disabled ~ label {
    @apply text-gray-400;
  }

  fieldset:not(.classic) input {
    @apply text-transparent border-0 focus:ring-0 w-0 h-0;
  }

  fieldset:not(.classic) label {
    @apply w-full h-full
    border border-gray-300
    bg-white rounded-md shadow-sm
    sm:text-sm focus:outline-hidden
    hover:bg-gray-200
    focus:ring-primary-500 focus:ring-1 focus:border-primary-500
    disabled:bg-gray-100;
  }

  fieldset:not(.classic) input:checked ~ label {
    @apply bg-primary-300 text-white;
  }

  legend {
    @apply whitespace-nowrap;
  }
</style>
