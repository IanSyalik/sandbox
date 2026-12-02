<script lang="ts">
  import FormField from './FormField.svelte'

  interface Props {
    label?: string | undefined;
    value?: string | number;
    unit?: string;
    min?: number;
    maxlength?: number;
    [key: string]: any
  }

  let {
    label = undefined,
    value = $bindable(''),
    unit = '',
    min = 0,
    maxlength = 10,
    ...rest
  }: Props = $props();
</script>

<FormField {label} type="number" {min} {maxlength} bind:value style="padding-right: {unit.length / 2 + 1.5}em" {...rest}>
  {#snippet after()}
    <div  class="absolute inset-y-0 right-3 flex items-center pointer-events-none">
      <span class="unit text-gray-500 sm:text-sm">{unit}</span>
    </div>
  {/snippet}
</FormField>
