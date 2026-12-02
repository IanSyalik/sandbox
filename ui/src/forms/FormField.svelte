<script lang="ts">
  import type {Snippet} from 'svelte'
  import type {HTMLInputAttributes} from 'svelte/elements'
  import {t} from 'src/i18n'

  interface Props extends Omit<HTMLInputAttributes, 'value' | 'children'> {
    label?: string
    helpText?: string
    value?: string | number | null
    validator?: (value: string) => string
    id?: string
    minlength?: number
    maxlength?: number
    required?: boolean
    class?: string
    /** replaces the default <input>; receives the field id */
    children?: Snippet<[{id: string | undefined}]>
    /** rendered after the default <input> */
    after?: Snippet
  }

  let {
    label,
    helpText = '',
    value = $bindable(''),
    validator,
    id,
    minlength = 0,
    maxlength = 100,
    required = true,
    class: className = '',
    children,
    after,
    ...rest
  }: Props = $props()

  let fieldId = $derived(id ?? label?.replace(/\./g, '-'))

  let input: HTMLInputElement | undefined = $state()
  $effect(() => {
    if (input && validator) input.setCustomValidity(validator(value as string))
  })
</script>

<div class="form-field {className}">
  {#if label}
    <label for={fieldId}>
      {label}
      {#if helpText}
        <!-- focusable so keyboard users can reach the help text -->
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <span class="help-text" tabindex="0" aria-label={helpText} role="note">
          <span title={helpText} aria-hidden="true">ⓘ</span>
        </span>
      {/if}
      {#if !required}<span class="text-muted">({t.general.optional})</span>{/if}
    </label>
  {/if}
  {#if children}
    {@render children({id: fieldId})}
  {:else}
    <div class="flex relative">
      <input id={fieldId} bind:this={input} bind:value {minlength} {maxlength} {required} {...rest} class="">
      {@render after?.()}
    </div>
  {/if}
</div>

<style lang="postcss" global>
  @reference "./../global.css";

  label {
    @apply block text-sm font-medium text-gray-700;
  }

  .form-field label {
    @apply mb-1;
  }

  .form-field input, .form-field select, .form-field textarea {
    @apply block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm sm:text-sm focus:outline-hidden focus:ring-primary-500 focus:ring-1 focus:border-primary-500 disabled:bg-gray-100;
  }

  .form-field.lg input, .form-field.lg select, .form-field.lg textarea {
    @apply text-lg;
  }
</style>
