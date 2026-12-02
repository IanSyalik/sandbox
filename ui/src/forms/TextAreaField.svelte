<script lang="ts">
  import {t} from 'src/i18n'
  import FormField from 'src/forms/FormField.svelte'

  interface Props {
    label?: string|undefined;
    value?: string;
    maxlength?: number;
    rows?: any;
    inBytes?: boolean;
    required?: boolean;
    [key: string]: any
  }

  let {
    label = undefined,
    value = $bindable(),
    maxlength = 1000,
    rows = $bindable((value?.split('\n').length ?? 0) + 1),
    inBytes = false,
    required = true,
    ...rest
  }: Props = $props();

  const encoder = new TextEncoder()

  let textarea: HTMLTextAreaElement | undefined = $state()
  let tooLong = $derived(inBytes ? encoder.encode(value).length > maxlength : (value?.length ?? 0) > maxlength)
  $effect.pre(() => {
    textarea?.setCustomValidity(tooLong ? t.errors.tooLong : '')
  })

  $effect.pre(() => {
    const lines = value?.split('\n').length ?? 0
    if (lines > rows) rows = lines
  })
</script>

<FormField {label} >
  {#snippet children({ id })}
    <div class="float-right text-sm -mt-6" class:text-red-500={tooLong}>
      {#if inBytes}
        <span title="bytes">{encoder.encode(value).length ?? 0} / {maxlength}</span>
      {:else}
        {value?.length ?? 0} / {maxlength}
      {/if}
    </div>
    <textarea {id} bind:this={textarea} bind:value {rows} {required} {...rest}></textarea>
  {/snippet}
</FormField>
