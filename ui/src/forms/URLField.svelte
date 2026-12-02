<script lang="ts">
  import FormField from './FormField.svelte'

  interface Props {
    label?: string|undefined;
    value?: string;
    required?: boolean;
    [key: string]: any
  }

  let { label = undefined, value = $bindable(''), required = true, ...rest }: Props = $props();

  const prefix = 'https://'

  async function onfocus(e: FormEvent) {
    if (!value) {
      value = prefix
      setTimeout(() => e.currentTarget?.setSelectionRange(value.length, value.length))
    }
  }

  function onblur() {
    if (value == prefix) value = ''
    value = value.replace(/#.*$/, '')
    if (value && !value.includes('://')) value = prefix + value
  }
</script>

<FormField type="url" bind:value {label} {onfocus} {onblur} maxlength={500} autocomplete="off" {required} {...rest}/>
